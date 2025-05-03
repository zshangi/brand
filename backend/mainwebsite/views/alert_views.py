from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from mainwebsite.models import AlertModal
from rest_framework.decorators import api_view
from mainwebsite.serializers import AlertModalSerializer
from rest_framework.response import Response

@api_view(http_method_names=['GET'])
def gtAlert(request,pk):
    report = AlertModal.objects.get(id=pk)
    serializer = AlertModalSerializer(report, many=False)
    return Response(serializer.data)