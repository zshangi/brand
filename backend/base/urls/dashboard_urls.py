from django.urls import path
from base.views import dashboard_views as views


urlpatterns = [
    path('<str:pk>/',views.getData,name='get-data'),

]
