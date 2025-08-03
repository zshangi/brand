from django.conf import settings
import requests
import json
from django.http import JsonResponse,HttpResponseRedirect
from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
from zeep import Client 
from django.shortcuts import redirect
from base.models import PayZarin,Plan
from django.contrib.auth.models import User
from django.utils import timezone
from urllib.parse import urlencode
from django.contrib.auth import authenticate
from rest_framework.decorators import api_view, permission_classes
from base.serializers import PayZarinSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

client = Client('https://www.zarinpal.com/pg/services/WebGate/wsdl')  # ✅ Correct usage
MERCHANT = "55b15189-24ba-4961-952c-35f04ad9a62b"
amount = 2000  # Rial / Required
description = "توضیحات مربوط به تراکنش را در این قسمت وارد کنید"  # Required
mobile = '09121539183'
email = 'n.ghobaei@gmail.com' # Optional
CallbackURL = 'https://dashboard.metrixz.com/api/v1/zarinpal/verify/'


@csrf_exempt
def send_request(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        amount = data.get('amount')
        user_id = data.get('userID')
        plan_id = data.get('planID')

        user = User.objects.get(id=user_id)
        plan = Plan.objects.get(_id=plan_id)

        # ساخت رکورد PayZarin قبل از پرداخت
        pay = PayZarin.objects.create(
            user=user,
            plan=plan,
            price=amount,
            isPaid=False
        )

        # ذخیره Authority موقت در رکورد
        result = client.service.PaymentRequest(MERCHANT, amount, description, email, mobile, CallbackURL)

        if result.Status == 100:
            # ذخیره Authority در رکورد
            pay.ref_id = result.Authority
            pay.save()

            return JsonResponse({'redirect_url': f'https://www.zarinpal.com/pg/StartPay/{result.Authority}'})
        else:
            return JsonResponse({'error': f'Error Code: {result.Status}'})
 


def verify(request):
    authority = request.GET.get('Authority')
    status = request.GET.get('Status')

    try:
        pay = PayZarin.objects.get(ref_id=authority)
    except PayZarin.DoesNotExist:
        return HttpResponse('پرداخت یافت نشد')

    if status == 'OK':
        result = client.service.PaymentVerification(MERCHANT, authority, int(pay.price))
        if result.Status == 100:
            pay.isPaid = True
            pay.paidAt = timezone.now()
            pay.ref_id = str(result.RefID)
            pay.save()
            params = urlencode({
            'status': 'success',
            'ref_id': result.RefID,
            'tab': 2,
            'paid': 'true'
            })

            # ریدایرکت به فرانت با refID
            return redirect(f'https://dashboard.metrixz.com/pricing?{params}')
        else:
            return redirect(f'https://dashboard.metrixz.com/pricing?status=fail')
    else:
        return redirect(f'https://dashboard.metrixz.com/pricing?status=cancel')


@api_view(['POST'])
def get_user_payments(request):
    user_id = request.data.get('user_id')
    if user_id:
        payments = PayZarin.objects.filter(user__id=user_id).order_by('-createdAt')
        serializer = PayZarinSerializer(payments, many=True)
        return Response(serializer.data)


@api_view(['POST'])
def verify_special_code(request):
    data = json.loads(request.body)
    code = data.get('code')
    user_id = data.get('userID')
    plan_id = data.get('planID')

    try:
        user = User.objects.get(id=user_id)
        plan = Plan.objects.get(_id=plan_id)
    except (User.DoesNotExist, Plan.DoesNotExist):
        return JsonResponse({"error": "User or plan not found"}, status=404)

    if code == '7B120AYS':
        existing_payment = PayZarin.objects.filter(
            user=user,
            plan=plan,
            ref_id=code,
            isPaid=True
        ).first()

        if existing_payment:
            # Already verified, just return success
            return Response({"message": "Already verified"}, status=status.HTTP_200_OK)

        # Create new free access record
        PayZarin.objects.create(
            user=user,
            plan=plan,
            price=0,
            ref_id=code,
            isPaid=True,
            paidAt=timezone.now()
        )
        return Response({"message": "Login successful"}, status=status.HTTP_200_OK)

    else:
        return JsonResponse({"error": "Invalid credentials"}, status=401)
