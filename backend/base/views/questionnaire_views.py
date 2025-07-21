from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import Questionnaire,DataSerie_Questionnaire,QuestionnaireItems,DataSeries,Questionnaire_Answer
from base.serializers import QuestionnaireSerializer,DataSerie_QuestionnaireSerializer,QuestionnaireItemsSerializer,QuestionnaireAnswerSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required
from django.core.exceptions import ValidationError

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



# --- GET Answers by DataSeries & Questionnaire ---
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


# --- Save or Update Answer ---


@csrf_exempt
@require_http_methods(["POST"])
def save_answer(request):
    try:
        data = json.loads(request.body)

        dataseries_id = data.get('dataseries')
        questionnaire_item_id = data.get('questionnaireItems')
        answer_value = data.get('answer')
        question_number = data.get('question_number')
        question_id = data.get('question_id')  # e.g., "Q001"

        if not all([dataseries_id, questionnaire_item_id]):
            return JsonResponse({'error': 'Missing required fields'}, status=400)

        dataseries = DataSeries.objects.get(_id=dataseries_id)
        questionnaire_item = QuestionnaireItems.objects.get(_id=questionnaire_item_id)

        answer_obj, created = Questionnaire_Answer.objects.update_or_create(
            dataseries=dataseries,
            questionnaireItems=questionnaire_item,
            defaults={
                'answer': answer_value,
                'question_number': questionnaire_item.questionNumber,
                'question_id': questionnaire_item.QuestionID,
            }
        )

        return JsonResponse({
            'message': 'Answer saved successfully',
            'created': created,
            'questionnaire_item_id': questionnaire_item_id,
            'question_number': question_number,
            'question_id': question_id,
            'answer': answer_value
        }, status=200)

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)