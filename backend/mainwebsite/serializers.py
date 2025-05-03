from django.db.models import fields
from django.contrib.auth.models import User

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework import serializers
from mainwebsite.models import AlertModal


# Question
class AlertModalSerializer(serializers.ModelSerializer):
    class Meta:
        model = AlertModal
        fields = '__all__'
