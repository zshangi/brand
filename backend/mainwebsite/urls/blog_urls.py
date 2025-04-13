from django.urls import path
from mainwebsite.views import blog_views as views

urlpatterns = [
    path('categories/', views.category_list, name='category-list'),
    path('tags/', views.tag_list, name='tag-list'),
    path('blogs/', views.blog_list, name='blog-list'),
    path('blogs/<slug:slug>/', views.blog_detail, name='blog-detail'),

]
