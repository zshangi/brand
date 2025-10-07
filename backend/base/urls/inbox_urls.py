from django.urls import path
from base.views import inbox_views as views


urlpatterns = [
    path('<str:pk>/',views.getInboxbyNumber,name='get-Inbox-by-Number'),
    path('reciever/<str:pk>/',views.getInboxByReciever,name='get-inbox-by-reciever'),
    path('sender/<str:pk>/',views.getInboxBySender,name='get-inbox-by-sender'),
    path('add-inbox/',views.add_inbox,name='add-inbox'),
    path('read/<str:pk>/', views.read_inbox, name='read_inbox'),
    path('archive/<str:pk>/', views.archive_inbox, name='archive_inbox'),
    path('del/<str:pk>/', views.del_inbox, name='del_inbox'),
    path('star/<str:pk>/', views.star_inbox, name='star_inbox'),
    path('isnotreaded/<str:pk>/',views.getIsNotReadedInboxByReciever,name='get-IsNotReaded-Inbox-ByReciever'),




]
