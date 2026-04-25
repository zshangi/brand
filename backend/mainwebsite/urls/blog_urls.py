from django.urls import path
from mainwebsite.views import blog_views as views

urlpatterns = [
    path('categories/', views.category_list, name='category-list'),
    path('tags/', views.tag_list, name='tag-list'),
    path('blogs/', views.blog_list, name='blog-list'),
    
    # Fixed paths (create, update, delete) MUST come BEFORE <slug:slug>
    path('blogs/create/', views.BlogCreateView.as_view(), name='blog-create'),
    path('blogs/<int:id>/update/', views.BlogUpdateView.as_view(), name='blog-update'),
    path('blogs/<int:pk>/delete/', views.blog_delete, name='blog-delete'),
    
    # Generic slug pattern — MUST be LAST
    path('blogs/<slug:slug>/', views.blog_detail, name='blog-detail'),
]