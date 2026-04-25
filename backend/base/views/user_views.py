from django.conf import settings
from django.http import HttpResponseRedirect
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from base.serializers import UserSerializer, UserSerializerWithToken
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from base.models import UserProfile,Inbox
from django.contrib.auth.hashers import make_password
from django.core.mail import EmailMessage
from rest_framework import status
import jwt
import random
from google.oauth2 import id_token
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from django.utils import timezone
from datetime import timedelta
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import send_mail
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from rest_framework.views import APIView
import requests
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from django.utils.text import slugify 
import json

from django.contrib.auth.hashers import check_password  # 👈 Add this line



def emailSender(data):
    try:
        email = EmailMessage(
            subject=data['subject'],
            body=data['body'],
            from_email='metrixz.site@gmail.com',
            to=[data['to'], ]
        )

        email.send()
        return True
    except:
        return False
    


@api_view(['POST'])
def register(request):
    data = request.data
    email = data.get('email')
    password = data.get('password')
    confirm_password = data.get('confirmPassword')
    mobile = data.get('mobile')
    verification_code = data.get('verificationCode')  # 👈 from frontend

    if password != confirm_password:
        return Response({"error": "Passwords do not match"}, status=400)

    if User.objects.filter(username=email).exists():
        return Response({"error": "Email already exists"}, status=400)

    # Create user but mark as inactive
    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        is_active=False  # 👈 User is not active until verified
    )

    user_profile = UserProfile.objects.create(user=user)
    user_profile.verification_code = verification_code
    user_profile.Mobile = mobile
    user_profile.code_expires_at = timezone.now() + timedelta(minutes=10)
    user_profile.save()

    subject = "MetrixZ Activation Email"
    from_email = 'MetrixZ <metrixz.site@gmail.com>'
    to_email = [email]

    html_content = render_to_string('email_templates/activation_email.html', {
        'username': user.username,
        'verification_code': verification_code,
    })

    text_content = f"Hi {user.username},\nPlease use the following code to activate your account: {verification_code}"

    email_obj = EmailMultiAlternatives(subject, text_content, from_email, to_email)
    email_obj.attach_alternative(html_content, "text/html")
    email_obj.send()

    return Response({"message": "Verification code sent via email and SMS"}, status=201)

@api_view(['POST'])
def login(request):
    """Authenticate user and return token"""
    data = request.data
    email = data.get('email')
    password = data.get('password')

    # Check if user exists
    try:
        user = User.objects.get(username=email)
    except User.DoesNotExist:
        return Response({"error": "این نام کاربری و رمز عبور موجود نیست"}, status=status.HTTP_401_UNAUTHORIZED)

    # Check password
    if not check_password(password, user.password):
        return Response({"error": "نام کاربری یا رمز عبور اشتباه است"}, status=status.HTTP_401_UNAUTHORIZED)

    # Check if user is active
    if not user.is_active:
        return Response(
            {"error": "حساب کاربری فعال نیست. لطفا ایمیل خود را تأیید کنید."},
            status=status.HTTP_401_UNAUTHORIZED
        )
    group_name = user.groups.values_list('name', flat=True).first()

    # Now authenticate and get token
    token, created = Token.objects.get_or_create(user=user)
    user_info = {
        'id': user.id,
        'email': user.email,
        'username': user.username,
        'isAdmin': user.is_superuser,
        'groupName' : group_name
    }
    return Response({
        "message": "Login successful",
        "token": token.key,
        "user": user_info
    }, status=status.HTTP_200_OK)



@api_view(['POST'])
def verify_code(request):
    data = request.data
    email = data.get('email')
    code = data.get('code')
    language = data.get('language', 'en')  # default to English

    try:
        user = User.objects.get(email=email)
        profile = UserProfile.objects.get(user=user)

        # Check if code is correct and not expired
        if profile.verification_code != code:
            return Response({"error": "Invalid code"}, status=status.HTTP_400_BAD_REQUEST)

        if profile.code_expires_at < timezone.now():
            return Response({"error": "Verification code has expired"}, status=status.HTTP_400_BAD_REQUEST)

        # Activate user
        user.is_active = True
        user.save()

        profile.is_verified = True
        profile.save()

        # --- Send Welcome Email ---
        subject_email = "Welcome to MetrixZ" if language == 'en' else "به متریکس خوش آمدید"
        from_email = 'MetrixZ <metrixz.site@gmail.com>'
        to_email = [user.email]

        html_template = f'email_templates/welcome_email_{language}.html'
        html_content = render_to_string(html_template, {
            'username': user.username,
            'email': user.email,
        })

        text_content = (
            f"Hi {user.username},\nWelcome to MetrixZ!" 
            if language == "en" 
            else f"{user.username} عزیز،\nبه متریکس خوش آمدید!"
        )

        email_message = EmailMultiAlternatives(subject_email, text_content, from_email, to_email)
        email_message.attach_alternative(html_content, "text/html")
        email_message.send()

        # --- Create Inbox Welcome Message ---
        last_msg = Inbox.objects.filter(receiver=user).order_by('id').last()
        next_number = f"INB{last_msg.id + 1:06d}" if last_msg else "INB000001"

        subject_inbox = "Welcome to MetrixZ" if language == 'en' else "فعال سازی اشتراک"
        content_inbox = (
            f"Dear {user.username},\n\n"
            "Thank you for verifying your email. Your account is now active!\n\n"
            "Best regards,\nMetrixZ Team"
        ) if language == 'en' else (
            f"{user.username} عزیز،\n\n"
            "با درود فراوان حساب کاربری شما فعال شد!\n\n"
            "حساب کاربری شما به مدت شش ماه فعال گردید!\n\n"
            "از اینکه پلتفرم Metrixz را انتخاب نمودید بسیار سپاسگزاریم"
        )

        Inbox.objects.create(
            number_inbox=next_number,
            sender=None,
            receiver=user,
            subject=subject_inbox,
            content=content_inbox,
            isReaded=False,
            isStared=False,
            isArchived=False,
            isDeleted=False,
        )

        # Generate token
        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Verification successful. Account activated.",
            "token": token.key,
            "user": {
                "id": user.id,
                "email": user.email,
                "username": user.username,
            }
        }, status=status.HTTP_200_OK)

    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
    

class GoogleLoginView(APIView):
    def post(self, request):
        code = request.data.get("code")
        if not code:
            return Response({"error": "Authorization code not provided"}, status=status.HTTP_400_BAD_REQUEST)

        # Exchange code for access token
        token_url = "https://oauth2.googleapis.com/token"
        token_data = {
            "code": code,
            "client_id": settings.GOOGLE_CLIENT_ID,
            "client_secret": settings.GOOGLE_CLIENT_SECRET,
            "redirect_uri": "http://dashboard.metrixz.com/oauth2/google/",
            "grant_type": "authorization_code"
        }
        token_response = requests.post(token_url, data=token_data)
        token_json = token_response.json()

        if "access_token" not in token_json:
            return Response({"error": "Failed to obtain access token"}, status=status.HTTP_400_BAD_REQUEST)

        access_token = token_json["access_token"]

        # Get user info from Google
        user_info_url = "https://www.googleapis.com/oauth2/v2/userinfo"
        user_info_response = requests.get(user_info_url, headers={"Authorization": f"Bearer {access_token}"})
        user_info = user_info_response.json()

        if "email" not in user_info:
            return Response({"error": "Failed to obtain user information"}, status=status.HTTP_400_BAD_REQUEST)

        user, created = User.objects.get_or_create(email=user_info["email"], defaults={'username': user_info["email"]})

        user_profile, _ = UserProfile.objects.get_or_create(user=user)

        # Update profile fields if available
        user_profile.login_method = 'google'

        # Optional fields from Google (may not always exist)
        if 'name' in user_info:
            full_name = user_info['name'].split()
            user_profile.firstName = full_name[0] if len(full_name) > 0 else ''
            user_profile.lastName = full_name[1] if len(full_name) > 1 else ''
        
        if 'picture' in user_info:
            user_profile.image = user_info['picture']
        
        people_api_url = "https://people.googleapis.com/v1/people/me?personFields=names,emailAddresses,photos,phoneNumbers"
        people_response = requests.get(people_api_url, headers={"Authorization": f"Bearer {access_token}"})
        people_info = people_response.json()

        # Safely extract the mobile number if available
        mobile_number = None
        if 'phoneNumbers' in people_info:
            for phone in people_info['phoneNumbers']:
                if phone.get('type') == 'mobile' or phone.get('canonicalForm'):  # Try to identify mobile
                    mobile_number = phone.get('value')
                    break

# Save it to the user profile if found
        if mobile_number:
            user_profile.mobile = mobile_number

        user_profile.save()

        token, _ = Token.objects.get_or_create(user=user)
        user_info = {
            'id': user.id,
            'email': user.email,
            'username': user.username,
        }

        return Response({"message": "Verification successful", "token": token.key, "user": user_info}, status=status.HTTP_200_OK)
        
#----------------------




@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getUserProfile(request):
    user = request.user
    serializer = UserSerializer(user, many=False)
    return Response(serializer.data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def updateUserProfile(request):
    user = request.user
    data = request.data

    user.first_name = data['name']
    # user.email = data['email']
    # user.username = data['email']

    # if data['password'] != '':
    #     user.password = make_password(data['password'])

    user.save()
    serializer = UserSerializerWithToken(user, many=False)
    return Response(serializer.data)


@api_view(['GET'])
def getUsers(request):
    users = User.objects.all()
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def registerUser(request):
    data = request.data
    username = data['email']
    password = data['password']

    try:
        # Create user
        user = User.objects.create(
            first_name=data['name'],
            username=data['email'],
            email=data['email'],
            password=make_password(data['password']),
            is_active=False,
        )

        # Create user profile for verification
        user_profile = UserProfile.objects.create(user=user)

        verification_code = random.randint(100000, 999999)

        user_profile.verification_code = str(verification_code)
        user_profile.code_expires_at = timezone.now() + timedelta(minutes=10)  # Code valid for 10 minutes
        user_profile.save()

        subject = "MetrixZ Activation Email"
        from_email = 'noreply@metrixz.com'
        to_email = [user.email]

        html_content = render_to_string('email_templates/activation_email.html', {
            'username': user.username,
            'verification_code': verification_code,
       })
        text_content = f"Hi {user.username},\nPlease use the following code to activate your account: {verification_code}"

        email = EmailMultiAlternatives(subject, text_content, from_email, to_email)
        email.attach_alternative(html_content, "text/html")

        email.send()

        return Response({'detail': 'Verification email sent. Check your inbox.'}, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    
    
@api_view(['POST'])
def recoveryUser(request):
    data = request.data
    username = data['username']
    print(username)
    
    try:
        user = User.objects.get(username=username)

        if user:
            # Create token
            token = RefreshToken.for_user(user).access_token

            # Prepare dynamic data for the template
            reset_link = f"https://dashboard.metrixz.com/?type=recover&token={str(token)}"

            # Render the HTML template with dynamic data
            html_content = render_to_string('email_templates/recovery_email.html', {
                'username': user.username,
                'reset_link': reset_link,
                'logo_url': "https://dashboard.metrixz.com/images/logowhite.svg",
            })

            # Strip HTML to create plain text fallback
            text_content = strip_tags(html_content)

            # Prepare email subject and recipient details
            subject = "Matrixz Password Recovery"
            from_email = 'noreply@matrixz.com'
            to_email = [user.email]

            # Create the email object and attach both HTML and plain-text versions
            email = EmailMultiAlternatives(subject, text_content, from_email, to_email)
            email.attach_alternative(html_content, "text/html")

            # Send the email
            email.send()

            message = {
                'detail': 'A recovery email has been sent. Please check your inbox.'
            }
            return Response(message, status=status.HTTP_200_OK)

    except User.DoesNotExist:
        message = {
            'detail': 'User not found.'
        }
        return Response(message, status=status.HTTP_404_NOT_FOUND)

    except Exception as e:
        message = {
            'detail': f'Error: {str(e)}'
        }
        return Response(message, status=status.HTTP_500_INTERNAL_SERVER_ERROR)




@api_view(['POST'])
def updateUsername(request):
    data = request.data
    username = data['username']
    print(username)
    



    # Strip HTML to create plain text fallback
    text_content = "username change request sent to admin. Result will be sent to new email. "
    # Prepare email subject and recipient details
    subject = "Request update Email"
    from_email = 'noreply@matrixz.com'
    to_email = username

    # Create the email object and attach both HTML and plain-text versions
    email = EmailMultiAlternatives(subject, text_content, from_email, to_email)
    email.attach_alternative(text_content, "text/html")

    # Send the email
    email.send()

    message = {
        'detail': 'A recovery email has been sent. Please check your inbox.'
    }
    return Response(message, status=status.HTTP_200_OK)






@api_view(['GET'])
def recoveryVerify(request, token):
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, ['HS256'])
        user = User.objects.get(id=payload['user_id'])
        # return HttpResponseRedirect('https://dashboard.metrixz.com/recover-pass?token=recover')
        return HttpResponseRedirect('https://dashboard.metrixz.com/recover-pass?token=recover')

    except:
        # return HttpResponseRedirect('https://dashboard.metrixz.com/recover-pass?token=fail')
        return HttpResponseRedirect('https://dashboard.metrixz.com/recover-pass?token=fail')


@api_view(['POST'])
def verifyEmail(request):
    data = request.data
    email = data.get('email')
    verification_code = data.get('code')

    try:
        user = User.objects.get(email=email)
        user_profile = UserProfile.objects.get(user=user)

        # Check if code matches and is not expired
        if user_profile.verification_code == verification_code and not user_profile.is_code_expired():
            # Activate the user
            user.is_active = True
            user.save()

            return Response({'detail': 'Email verified successfully!'}, status=status.HTTP_200_OK)
        else:
            return Response({'detail': 'Invalid or expired code.'}, status=status.HTTP_400_BAD_REQUEST)

    except User.DoesNotExist:
        return Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)


@api_view(['POST'])
def reset_password(request):
    token = request.data.get('token')
    new_password = request.data.get('password')

    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=['HS256'])
        user = User.objects.get(id=payload['user_id'])

        # Reset user's password
        user.set_password(new_password)
        user.save()

        return Response({'success': True}, status=status.HTTP_200_OK)
    except jwt.ExpiredSignatureError:
        return Response({'error': 'Token has expired'}, status=status.HTTP_400_BAD_REQUEST)
    except jwt.InvalidTokenError:
        return Response({'error': 'Invalid token'}, status=status.HTTP_400_BAD_REQUEST)
    except User.DoesNotExist:
        return Response({'error': 'User does not exist'}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def updatePassword(request):
    user = request.user
    data = request.data
    
    # Check if user wants to change the password
    if 'password' in data and 'newPassword' in data and 'confirmPassword' in data:
        # Ensure current password is provided and correct
        if not user.check_password(data['password']):
            return Response({'detail': 'Current password is incorrect.'}, status=status.HTTP_400_BAD_REQUEST)
        
 
        # Update user's password
        user.set_password(data['newPassword'])
    
    # Update other profile fields (if needed)
    user.first_name = data.get('name', user.first_name)
    user.save()
    
    serializer = UserSerializerWithToken(user, many=False)
    return Response(serializer.data)


    
        
# @csrf_exempt
# def google_login(request):
#     import json
#     if request.method == "POST":
#         body = json.loads(request.body)
#         token = body.get("token")

#         try:
#             # Verify the token with Google
#             idinfo = id_token.verify_oauth2_token(token, requests.Request(), settings.GOOGLE_CLIENT_ID)
            

#             # Get user info
#             email = idinfo["email"]
#             name = idinfo["name"]

#             # Check if user exists, create if not
#             user, created = User.objects.get_or_create(
#                 username=email, 
#                 defaults={"email": email, "first_name": name,  "password" :make_password("Brand@123"),
#             "is_active" : True,}
#             )
#             user_profile, created = UserProfile.objects.get_or_create(user=user)

#             # Generate tokens using SimpleJWT
#             refresh = RefreshToken.for_user(user)
#             access_token = str(refresh.access_token)

#             # Prepare the response data
#             user_data = {
#                 "id": user.id,
#                 "username": user.email,
#                 "name": user.first_name,
#                 "token": access_token,  # Send the access token
#             }

#             return JsonResponse({"message": "User authenticated", "user": user_data}, status=200)

#         except ValueError as e:
#             return JsonResponse({"error": str(e)}, status=400)

#     return JsonResponse({"error": "Invalid request method"}, status=405)


@api_view(['POST'])
def change_password(request):
    email = request.data.get('email')
    current_password = request.data.get('currentPassword')
    new_password = request.data.get('newPassword')
    confirm_password = request.data.get('confirmPassword')

    if not all([email, current_password, new_password, confirm_password]):
        return Response({'error': 'All fields are required'}, status=status.HTTP_400_BAD_REQUEST)

    if new_password != confirm_password:
        return Response({'error': 'New passwords do not match'}, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(username=email, password=current_password)
    if user is None:
        return Response({'error': 'Invalid email or current password'}, status=status.HTTP_401_UNAUTHORIZED)

    user.set_password(new_password)
    user.save()

    return Response({'message': 'Password changed successfully'}, status=status.HTTP_200_OK)



@csrf_exempt
def send_sms(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        from_num = data.get('fromNum')
        to_num = data.get('toNum')
        content = data.get('content')
        pattern_id = data.get('patternID')
        sms_type = data.get('type')
        token = data.get('token')

        soap_body = f"""
        <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wbs="http://wbs.webservice/">
            <soapenv:Header/>
            <soapenv:Body>
                <wbs:SendSMSByPattern>
                    <fromNum>{from_num}</fromNum>
                    <toNum>{to_num}</toNum>
                    <Content>{content}</Content>
                    <patternID>{pattern_id}</patternID>
                    <Type>{sms_type}</Type>
                    <token>{token}</token>
                </wbs:SendSMSByPattern>
            </soapenv:Body>
        </soapenv:Envelope>"""

        headers = {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Content-Length': str(len(soap_body))
        }

        response = requests.post('https://my.hiro-sms.com/wbs/send.php?wsdl', data=soap_body, headers=headers)
        
        return HttpResponse(response.content, status=response.status_code, content_type='text/xml')
    else:
        return JsonResponse({'error': 'Invalid request method'}, status=400)

