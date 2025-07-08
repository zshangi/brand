from django.urls import path
from base.views import analysis_views as views


urlpatterns = [
    path('add-initial-setting/',views.initial_setting,name='initial-setting'),
    path('initial-setting/<str:pk>/', views.getInitialSetting, name='get-initial-setting'),
    path('by-user-initial-setting/<str:pk>/', views.getInitialSettingbyuser, name='get-initial-setting-by-user'),

    path('data-series/', views.getDataSeries, name='get-data-series'),
    path('data-series/update/', views.update_data_series, name='update-ata-series'),
    path('data-series/add-data-series/', views.add_data_series, name='add-data-series'),
    path('data-series/active-report-request/', views.active_Report_Request, name='active-report-request'),
    path('data-series/<str:pk>/', views.getDataSeriesByBrand, name='get-data-series'),
    path('data-series/submitted-report/<str:pk>/', views.getDataSeriesBySubmittedReport, name='get-data-submitted-Report'),
    path('data-series/byid/<str:pk>/', views.getDataSeriesById, name='get-data-series-by-Id'),
    path('data-series/completed/<str:pk>/', views.getDataSeriesCompleted, name='get-DataSeries-By-completed'),
    path('data-series/del/<int:pk>/', views.delete_dataseries, name='delete_dataseries'),

    path('question/save-overview/', views.save_overview, name='save-oveview'),
    path('question/save-comunications/', views.save_commiunications, name='save-commiunications'),
    path('question/save-affiliateretails/', views.save_affiliateretails, name='save-affiliateretails'),
    path('question/save-salesprocess/', views.save_salesprocess, name='save-salesProcess'),
    path('question/save-systemCapacity/', views.save_systemcapacity, name='save-systemcapacity'),
    path('question/save-feedback/', views.save_feedback, name='save-oveview'),

    path('fastapi/<str:pk>/', views.fastapi, name='fast-api'),
    path('test/',views.test,name='test'),
 
]
