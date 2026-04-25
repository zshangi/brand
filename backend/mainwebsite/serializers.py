from django.db.models import fields
from django.contrib.auth.models import User

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework import serializers
from mainwebsite.models import AlertModal,BlogPost


# Question
class AlertModalSerializer(serializers.ModelSerializer):
    class Meta:
        model = AlertModal
        fields = '__all__'

class BlogSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = [
            "id",
            "title_fa",
            "title_en",
            "slug",
            "content_fa",
            "content_en",
            "category",
            "tags",
            "image",
            "typeLang",
        ]