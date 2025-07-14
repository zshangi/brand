from django.urls import path
from base.views import questionnaire_views as views


urlpatterns = [
    path('list-questionnaires/',views.list_questionnaires,name='list-questionnaires'),
    path('dataseries-questionnaires/<str:pk>/',views.dataseries_questionnaires,name='dataseries-questionnaires'),
    path('questionnaire-item/questionnaire/<str:pk>/',views.questionnaireItems_by_questionnaire,name='questionnair-item-by-questionnaires'),

 
]
