# dashboardContent/urls.py

from django.urls import path
from . import views

urlpatterns = [
    path('categories/', views.get_all_categories, name='get_all_categories'),
    path('categories/<str:pk>/', views.get_subcategory_data, name='get-subcategory-data'),

]