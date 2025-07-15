from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import Questionnaire,DataSerie_Questionnaire,QuestionnaireItems,Questionnaire_Answers
from base.serializers import QuestionnaireSerializer,DataSerie_QuestionnaireSerializer,QuestionnaireItemsSerializer,QuestionnaireAnswerSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required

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
        answers = Questionnaire_Answers.objects.filter(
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
        question_item_id = data.get('questionnaireItems')
        answer_text = data.get('answer')

        # Check if answer already exists
        existing_answer = Questionnaire_Answers.objects.filter(
            dataseries_id=dataseries_id,
            questionnaireItems_id=question_item_id
        ).first()

        if existing_answer:
            existing_answer.answer = answer_text
            existing_answer.save()
            return JsonResponse({'message': 'Answer updated', '_id': existing_answer._id}, status=200)
        else:
            new_answer = Questionnaire_Answers.objects.create(
                dataseries_id=dataseries_id,
                questionnaireItems_id=question_item_id,
                answer=answer_text
            )
            return JsonResponse({'message': 'Answer created', '_id': new_answer._id}, status=201)

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)