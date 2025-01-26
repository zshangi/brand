from django.urls import path
from base.views import company_views as views


urlpatterns = [
    path('user/<str:pk>/',views.getCompaniesByUser,name='get-company-by-user'),

]
