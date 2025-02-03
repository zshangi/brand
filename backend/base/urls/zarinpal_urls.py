from django.urls import path
from base.views import zarinpal_views as views


urlpatterns = [
   path('request/', views.send_request, name='request'),
    path('verify/', views.verify , name='verify'),

]
