from django.urls import path
from base.views import report_views as views


urlpatterns = [
    path('add-report/',views.save_report,name='add-report'),
    path('check-duplicate/',views.check_duplicate_report,name='check-duplicate-report'),
    path('report-brand/<str:pk>/', views.getReportByBrand, name='report-by-brand'),
    path('requested-report/', views.getRequestedReport, name='get-requested-report'),
    path('requested-report/<str:report_id>/', views.dashboard_data_for_report, name='dashboard_data_for_report'),
    path('answers/<str:report_id>/', views.get_answers_by_report, name='dashboard_data_for_report'),
    path('questions-by-report/<str:report_id>/', views.get_questions_by_report, name='dashboard_question_for_report'),



]
