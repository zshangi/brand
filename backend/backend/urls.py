"""backend URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/3.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.conf import settings

urls = [
    path('users/', include('base.urls.user_urls')),
    path('userProfile/', include('base.urls.userProfile_urls')),
    path('dashboard/', include('base.urls.dashboard_urls')),
    path('companies/', include('base.urls.company_urls')),
    path('brands/', include('base.urls.brand_urls')),
    path('analysis/', include('base.urls.analysis_urls')),
    path('report/', include('base.urls.report_urls')),
    path('inbox/', include('base.urls.inbox_urls')),
    path('zarinpal/', include('base.urls.zarinpal_urls')),
    path('index/', include('base.urls.index_urls')),
    path('requestDemo/', include('base.urls.requestDemo_urls')),
    path('blog/', include('mainwebsite.urls.blog_urls')),
    path('alert/', include('mainwebsite.urls.alert_urls')),
    path('questionnaire/', include('base.urls.questionnaire_urls')),
    path('content/', include('dashboardContent.urls')),
    path('admin/', include('base.urls.admin_urls')),




]


urlpatterns = []
if settings.DEBUG :
    urlpatterns.append(path('admin/', admin.site.urls))
urlpatterns.append(path('api/v1/', include(urls)))

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
