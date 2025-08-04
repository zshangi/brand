from django.urls import path
from base.views import index_views as views


urlpatterns = [
    path('',views.getIndex,name='get-Index-By-namer'),
    path('byname/',views.getIndexByname,name='get-Index-By-namer'),
 



]
