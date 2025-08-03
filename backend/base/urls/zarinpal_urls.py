from django.urls import path
from base.views import zarinpal_views as views


urlpatterns = [
   path('request/', views.send_request, name='request'),
    path('verify/', views.verify , name='verify'),
    path('get-user-payments/', views.get_user_payments , name='user-payments'),
    path('verify-special-code/', views.verify_special_code , name='verify-special_code'),


]
