from django.urls import path
from base.views import brand_views as views


urlpatterns = [
    path('id/<str:pk>/',views.getBrandById,name='get-brand-by-id'),
    path('user/<str:pk>/',views.getBrandsByUser,name='get-brands-by-user'),
    path('add-brand-profile/',views.add_brand_profile,name='add-brand-profile'),
    path('edit-brand-profile/',views.edit_brand_profile,name='edit-brand-profile'),
    path('active-brand/',views.active_brand,name='active-brand'),
    path('stepone-brand-profile/',views.save_stepOne_brand_profile,name='add-stepone-brand-profile'),
    path('del/<int:pk>/', views.delete_brand_profile, name='delete_brand_profile'),
    path('confirm-data/',views.confirm_data,name='confirm-data'),


]
