from django.urls import path
from base.views import user_views as views

urlpatterns = [
    path('login/', views.login, name='token-obtain-pair'),
    path('profile/', views.getUserProfile, name='users-profile'),
    path('profile/update/', views.updatePassword, name='user-profile-update'),
    path('', views.getUsers, name='users'),
    path('register/', views.register, name='register'),
    path('recoveryUser/', views.recoveryUser, name='recoveryUser'),
    path('verify/', views.verify_code, name='verify-email'),
    path('reset-password/', views.reset_password, name='reset-password'),
    path('recoveryverify/<str:token>/', views.recoveryVerify, name='verify-recovery'),
    # path('token/refresh/', views.MyTokenRefreshView.as_view(), name='token_refresh'),
    # path('google-signup/', views.GoogleSignUpView.as_view(), name='google-signup'),
    # path('test/', views.testEmail, name='test-email'),
    path('update-username/', views.updateUsername, name='update-Username'),
    path('google-login/', views.GoogleLoginView.as_view(), name='google-login'),
    path('change-password/', views.change_password, name='change_password'),


]
