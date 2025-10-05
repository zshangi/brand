from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import BrandProfile,Company
from base.serializers import BrandProfileSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required

@api_view(http_method_names=['GET'])
def getBrands(request):
    brand_profiles = BrandProfile.objects.all().order_by('-_id')
    serializer = BrandProfileSerializer(brand_profiles, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getBrandById(request,pk):
    brand_profile = BrandProfile.objects.get(_id=pk)
    serializer = BrandProfileSerializer(brand_profile, many=False)
    return Response(serializer.data)

