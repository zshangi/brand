from django.urls import path
from base.views import admin_views as views


urlpatterns = [
    path('brands/',views.getBrands,name='get-brands'),
    path('brands/<str:pk>/',views.getBrandById,name='get-brands-by-id'),
    path('dataseries/',views.getDataSeries,name='get-dataseries'),
    path('dataseries/by-brand/<str:pk>/',views.getDataSeriesByBrand,name='get-dataseries-by-brand'),



]
