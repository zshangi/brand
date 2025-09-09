from django.urls import path
from base.views import userProfile_views as views

urlpatterns = [
    path('', views.get_all_user_data, name='all-data'),
    path('get-guide-info/<str:pk>/', views.get_user_dashboard_data, name='dashboard'),
    path('mark-guide-shown/<str:pk>/', views.mark_guide_as_shown, name='mark_guide_as_shown'),
    path('mark-guideAnalysis-shown/<str:pk>/', views.mark_guideAnalysis_as_shown, name='mark_analysisguide_as_shown'),
    path('mark-guideBrands-shown/<str:pk>/', views.mark_guideBrands_as_shown, name='mark_brandsguide_as_shown'),

    path('edit-image/<str:pk>/', views.edit_image, name='edit-image'),
    path('userprofile-edit/<str:pk>/', views.edit_userProfile, name='edit-userProfile'),
]
