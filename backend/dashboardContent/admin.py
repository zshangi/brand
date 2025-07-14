from django.contrib import admin
from .models import *
from django.core.files.storage import default_storage
from django import forms
from django.conf import settings
import base64
# Register your models here.
admin.site.register(Category)
admin.site.register(SubCategory)
admin.site.register(MainMenu)
admin.site.register(SubMenu)
admin.site.register(Content)

