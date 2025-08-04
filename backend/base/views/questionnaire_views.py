from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import Questionnaire,DataSerie_Questionnaire,QuestionnaireItems,DataSeries,Questionnaire_Answer,BrandProfile,InitialSettingBrand
from base.serializers import QuestionnaireSerializer,DataSerie_QuestionnaireSerializer,QuestionnaireItemsSerializer,QuestionnaireAnswerSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required
from django.core.exceptions import ValidationError
from django.db.models import Q
from ..utils.formulas import compute_all_indicators, get_answers_for_dataseries
from django.db.models import Case, When, Value, IntegerField
from django.db.models import IntegerField, Subquery
from django.db.models.functions import Cast  # ← This was missing!
@api_view(http_method_names=['GET'])
def list_questionnaires(request):
    Questionnaires = Questionnaire.objects.all()
    serializer = QuestionnaireSerializer(Questionnaires, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def dataseries_questionnaires(request,pk):
    DataSerie_Questionnaires = DataSerie_Questionnaire.objects.filter(dataseries_id=pk)
    serializer = DataSerie_QuestionnaireSerializer(DataSerie_Questionnaires, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def questionnaireItems_by_questionnaire(request,pk):
    questionnaireItems = QuestionnaireItems.objects.filter(questionnaire_id=pk)
    serializer = QuestionnaireItemsSerializer(questionnaireItems, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_answers_by_dataseries_and_questionnaire(request, ds_id, qn_id):
    try:
        answers = Questionnaire_Answer.objects.filter(
            dataseries_id=ds_id,
            questionnaireItems__questionnaire_id=qn_id
        )
        serializer = QuestionnaireAnswerSerializer(answers, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response({'error': str(e)}, status=500)



@csrf_exempt
@require_http_methods(["POST"])
def save_answer(request):
    try:
        data = json.loads(request.body)
        dataseries_id = data.get('dataseries')
        questionnaire_item_id = data.get('questionnaireItems')
        answer_value = data.get('answer')  # can be string, number, or null

        if not all([dataseries_id, questionnaire_item_id]):
            return JsonResponse({'error': 'Missing required fields: dataseries or questionnaireItems'}, status=400)

        # Fetch related objects
        try:
            dataseries = DataSeries.objects.get(_id=dataseries_id)
            questionnaire_item = QuestionnaireItems.objects.get(_id=questionnaire_item_id)
        except DataSeries.DoesNotExist:
            return JsonResponse({'error': 'DataSeries not found'}, status=404)
        except QuestionnaireItems.DoesNotExist:
            return JsonResponse({'error': 'Questionnaire item not found'}, status=404)

        questionnaire = questionnaire_item.questionnaire

        # Step 1: Save or update the answer
        answer_obj, created = Questionnaire_Answer.objects.update_or_create(
            dataseries=dataseries,
            questionnaireItems=questionnaire_item,
            defaults={'answer': answer_value}
        )

        # Step 2: Get all relevant base questions (input or header), EXCLUDE header + simple
        base_questions = QuestionnaireItems.objects.filter(
            questionnaire=questionnaire,
            questionType__in=['input', 'header']
        ).exclude(
            questionType='header',
            answerType='simple'
        )

        # Step 3: Find disabled parent headers (header + yesno/checkbox with answer = 'no')
        disabled_parents = Questionnaire_Answer.objects.filter(
            dataseries=dataseries,
            questionnaireItems__in=base_questions.filter(
                questionType='header',
                answerType__in=['checkbox', 'yesno']
            )
        ).filter(
            Q(answer__iexact='no') |
            Q(answer='0') |
            Q(answer='') |
            Q(answer=None)
        ).values_list('questionnaireItems__questionNumber', flat=True)

        # Step 4: Get all questions that should be counted (not hidden by dependency)
        relevant_questions = base_questions.annotate(
            dependency_int=Cast(
                Case(
                    When(dependency__isnull=True, then=Value(None)),
                    When(dependency='', then=Value(None)),
                    default='dependency'  # This should be a string that can be cast to int
                ),
                IntegerField()
            )
        ).filter(
            Q(dependency__isnull=True) |
            Q(dependency='') |
            ~Q(dependency_int__in=list(disabled_parents))
        )

        total_relevant = relevant_questions.count()

        # Step 5: Count how many of the relevant questions have non-empty answers
        if total_relevant == 0:
            percent_complete = 0
            answered_count = 0
        else:
            answered_count = Questionnaire_Answer.objects.filter(
                dataseries=dataseries,
                questionnaireItems__in=relevant_questions
            ).exclude(answer__isnull=True).exclude(answer="").count()

            answered_count = min(answered_count, total_relevant)
            percent_complete = int((answered_count / total_relevant) * 100)

        # Step 6: Update or create DataSerie_Questionnaire entry
        ds_questionnaire, _ = DataSerie_Questionnaire.objects.get_or_create(
            dataseries=dataseries,
            questionnaire=questionnaire,
            defaults={'numberComplete': 0, 'percentComplete': 0}
        )

        ds_questionnaire.numberComplete = answered_count
        ds_questionnaire.percentComplete = min(100, percent_complete)
        ds_questionnaire.save()

        # Step 7: Update overall DataSeries.percentComplete
        # List of 6 core questionnaire nameEn values
        core_names_en = [
            '1: Overview',
            '5: Sales Process',
            '3: points-of-sale',
            '4: System Capacity',
            '2: Communications',
            '6: Feedbacks'
        ]

        core_progress = DataSerie_Questionnaire.objects.filter(
            dataseries=dataseries,
            questionnaire__nameEn__in=core_names_en
        )

        if core_progress.exists():
            # Always divide by 6 (total expected)
            total_percent = sum(item.percentComplete for item in core_progress)
            average_percent = int(total_percent / 6)
        else:
            average_percent = 0

        dataseries.percentComplete = max(0, min(100, average_percent))
        dataseries.save()

        # Step 8: Return success response with progress
        return JsonResponse({
            'message': 'Answer saved and progress updated successfully',
            'created': created,
            'questionnaire_item_id': questionnaire_item_id,
            'answer': answer_value,
            'percentComplete': percent_complete,
            'numberComplete': answered_count,
            'totalRelevantQuestions': total_relevant,
            'dataSeriesPercentComplete': dataseries.percentComplete,
            'questionnaireNameEn': questionnaire.nameEn,
            'questionnaireNameFa': questionnaire.nameFa,
        }, status=200)

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)






def get_all_dataseries_with_all_indicators(brand_profile):
    from base.models import InitialSettingBrand  # import inside function if necessary

    dataseries_list = DataSeries.objects.filter(brandprofile=brand_profile).order_by('-createdAt')
    
    # Get the shared QA.01 and QA.07 from InitialSettingBrand
    settings = InitialSettingBrand.objects.filter(brandprofile=brand_profile).first()
    qa01_value = float(settings.QA01) if settings and settings.QA01 else 0
    qa07_value = float(settings.QA07) if settings and settings.QA07 else 0

    result = []
    for ds in dataseries_list:
        answers = get_answers_for_dataseries(ds)

        # Inject QA.01 and QA.07 from initial settings
        answers['QA.01'] = qa01_value
        answers['QA.07'] = qa07_value

        indicators = compute_all_indicators(answers)

        result.append({
            'id': ds._id,
            'name': ds.name,
            'createdAt': ds.createdAt,
            'percentComplete': ds.percentComplete,
            'indicators': indicators
        })
    
    return result

# === DASHBOARD API ENDPOINT ===
@api_view(['GET'])
def dashboard_data_all_indicators(request,pk):
    try:
        # Assuming the user is authenticated and has a brandprofile
        # if not hasattr(request.user, 'brandprofile'):
        #     return Response({'error': 'User not associated with a brand profile'}, status=400)
            
        brand_profile = BrandProfile.objects.get(_id=pk)
        dataseries_with_indicators = get_all_dataseries_with_all_indicators(brand_profile)
        
        return Response({
            'dataseries': dataseries_with_indicators
        })
    except Exception as e:
        return Response({'error': str(e)}, status=500)
    
    
    
    
    
 