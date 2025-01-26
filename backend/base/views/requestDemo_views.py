from rest_framework.decorators import api_view
from rest_framework.response import Response

from base.models import RequestDemo
from base.serializers import RequestDemoSerializer
from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse

@csrf_exempt
def add_inbox(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        firstName = data.get('firstName')
        lastName = data.get('lastName')
        email = data.get('email')
        phone = data.get('phone')
        country = data.get('country')
        desc = data.get('desc')

        request = RequestDemo.objects.create(firstName=firstName,lastName=lastName,email=email,phone=phone,country=country,desc=desc)
        return JsonResponse({'status': 'success'}, status=201)

        
    return JsonResponse({'error': 'Invalid request'}, status=400)





