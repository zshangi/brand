from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import Questionnaire,DataSerie_Questionnaire,QuestionnaireItems,DataSeries,Questionnaire_Answer,BrandProfile
from base.serializers import QuestionnaireSerializer,DataSerie_QuestionnaireSerializer,QuestionnaireItemsSerializer,QuestionnaireAnswerSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required
from django.core.exceptions import ValidationError

from ..utils.formulas import compute_all_indicators, get_answers_for_dataseries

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
        answer_value = data.get('answer')

        if not all([dataseries_id, questionnaire_item_id]):
            return JsonResponse({'error': 'Missing required fields'}, status=400)

        dataseries = DataSeries.objects.get(_id=dataseries_id)
        questionnaire_item = QuestionnaireItems.objects.get(_id=questionnaire_item_id)

        answer_obj, created = Questionnaire_Answer.objects.update_or_create(
            dataseries=dataseries,
            questionnaireItems=questionnaire_item,
            defaults={
                'answer': answer_value,
            }
        )

        return JsonResponse({
            'message': 'Answer saved successfully',
            'created': created,
            'questionnaire_item_id': questionnaire_item_id,
            'answer': answer_value
        }, status=200)

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

# === ADD THIS FUNCTION ===
def get_all_dataseries_with_all_indicators(brand_profile):
    dataseries_list = DataSeries.objects.filter(brandprofile=brand_profile).order_by('-createdAt')
    
    result = []
    for ds in dataseries_list:
        answers = get_answers_for_dataseries(ds)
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
   
        brand_profile = BrandProfile.objects.get(_id=pk)
        dataseries_with_indicators = get_all_dataseries_with_all_indicators(brand_profile)
        
        return Response({
            'dataseries': dataseries_with_indicators
        })
    except Exception as e:
        return Response({'error': str(e)}, status=500)