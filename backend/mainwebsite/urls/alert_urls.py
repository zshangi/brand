from django.urls import path
from mainwebsite.views import alert_views as views

urlpatterns = [
    path('<str:pk>/',views.gtAlert,name='get-data'),

]
