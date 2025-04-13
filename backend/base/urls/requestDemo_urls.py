from django.urls import path
from base.views import requestDemo_views as views


urlpatterns = [
    path('add/',views.add_demo,name='get-company-by-user'),

]
