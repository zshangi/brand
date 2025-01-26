from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import BrandProfile,Company,QuestionSalesProcess
from base.serializers import BrandProfileSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required

@api_view(http_method_names=['GET'])
def getData(request,pk):
    salesprocess = QuestionSalesProcess.objects.filter(dataseries__brandprofile_id=pk).first()
    QC02 = salesprocess.QC02
    QC05 = salesprocess.QC05
    I7 = (QC05/QC02)*100
    I7 = round(I7)/100
    print(I7)
    return JsonResponse({'status': 'success', 'I7':I7}, status=201)



