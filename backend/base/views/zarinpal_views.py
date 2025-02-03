from django.conf import settings
import requests
import json
from django.http import JsonResponse
from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
from zeep import Client 
from django.shortcuts import redirect


client = Client('https://www.zarinpal.com/pg/services/WebGate/wsdl')  # ✅ Correct usage
MERCHANT = "55b15189-24ba-4961-952c-35f04ad9a62b"
amount = 1000  # Rial / Required
description = "توضیحات مربوط به تراکنش را در این قسمت وارد کنید"  # Required
mobile = '09121539183'
email = 'n.ghobaei@gmail.com' # Optional
CallbackURL = 'http://localhost:8000/api/v1/zarinpal/verify/'


@csrf_exempt
def send_request(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        amount = data.get('amount')
        request.session['amount'] = amount
        result = client.service.PaymentRequest(MERCHANT, amount, description, email, mobile, CallbackURL)
        if result.Status == 100:
            redirect_url = 'https://www.zarinpal.com/pg/StartPay/' + str(result.Authority)
            return JsonResponse({'redirect_url': redirect_url})
        else:
            return JsonResponse({'error': 'Error Code: ' + str(result.Status)})
    
    
def verify(request):
    if request.GET.get('Status') == 'OK': 
        result = client.service.PaymentVerification(MERCHANT, request.GET['Authority'], amount)  
        if result.Status ==100:
            return HttpResponse('Transaction success.\nRefID: ' + str(result.RefID))
        elif result.Status ==101:
            return HttpResponse('Transaction submitted. ' + str(result.Status))
        else:
            return HttpResponse('Transaction Falied.\nStatus ' + str(result.Status))

    else:
        return HttpResponse('Transaction Falied or cancelled by user' )
