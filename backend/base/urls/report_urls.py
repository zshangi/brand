from django.urls import path
from base.views import report_views as views


urlpatterns = [
    path('add-report/',views.save_report,name='add-report'),
    path('check-duplicate/',views.check_duplicate_report,name='check-duplicate-report'),
    path('report-brand/<str:pk>/', views.getReportByBrand, name='report-by-brand'),
    path('section-report/<str:pk>/', views.getReportSectionByReport, name='reportsection-by-id'),


]
