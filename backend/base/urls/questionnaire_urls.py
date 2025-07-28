from django.urls import path
from base.views import questionnaire_views as views


urlpatterns = [
    path('list-questionnaires/',views.list_questionnaires,name='list-questionnaires'),
    path('dataseries-questionnaires/<str:pk>/',views.dataseries_questionnaires,name='dataseries-questionnaires'),
    path('questionnaire-item/questionnaire/<str:pk>/',views.questionnaireItems_by_questionnaire,name='questionnair-item-by-questionnaires'),
    path('answers/dataseries/<str:ds_id>/questionnaire/<str:qn_id>/', views.get_answers_by_dataseries_and_questionnaire, name='get-answers-ds-qn'),
    path('answers/save/', views.save_answer, name='save-answer'),
    path('dashboard-data/<str:pk>/', views.dashboard_data_all_indicators, name='dashboard-data'),

]
