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
from base.models import UserProfile
from django.contrib.auth.hashers import make_password
from django.core.mail import EmailMessage
from rest_framework import status
import jwt
import random
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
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
from google.oauth2 import id_token
from google.auth.transport import requests

def emailSender(data):
    try:
        email = EmailMessage(
            subject=data['subject'],
            body=data['body'],
            from_email='noreply@metrixz.com',
            to=[data['to'], ]
        )

        email.send()
        return True
    except:
        return False
    
class MyTokenRefreshView(TokenRefreshView):
    throttle_scope = 'refresh_token'


class MyCreatorTokenSerializer(TokenObtainPairSerializer):

    def validate(self, attrs):
        data = super().validate(attrs)

        serializer = UserSerializerWithToken(self.user).data

        for k, v in serializer.items():
            data[k] = v

        return data


class MyCreatorTokenView(TokenObtainPairView):
    serializer_class = MyCreatorTokenSerializer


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
@permission_classes([IsAdminUser])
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

        # Generate a 6-digit verification code
        verification_code = random.randint(100000, 999999)

        # Save the code and expiration time in the UserProfile
        user_profile.verification_code = str(verification_code)
        user_profile.code_expires_at = timezone.now() + timedelta(minutes=10)  # Code valid for 10 minutes
        user_profile.save()

        # Prepare the HTML email
        subject = "MetrixZ Activation Email"
        from_email = 'noreply@metrixz.com'
        to_email = [user.email]

        # Load the HTML template and render it with dynamic data
        html_content = render_to_string('email_templates/activation_email.html', {
            'username': user.username,
            'verification_code': verification_code,
       })
        text_content = f"Hi {user.username},\nPlease use the following code to activate your account: {verification_code}"

        # Create the email object and attach both HTML and plain-text versions
        email = EmailMultiAlternatives(subject, text_content, from_email, to_email)
        email.attach_alternative(html_content, "text/html")

        # Send the email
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
            reset_link = f"https://brandamooz.ir/#/?type=recover&token={str(token)}"

            # Render the HTML template with dynamic data
            html_content = render_to_string('email_templates/recovery_email.html', {
                'username': user.username,
                'reset_link': reset_link,
                'logo_url': "https://brandamooz.ir/images/logowhite.svg",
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
    text_content = username
    # Prepare email subject and recipient details
    subject = "Request update Email"
    from_email = 'noreply@matrixz.com'
    to_email = ['zshangi@gmail.com']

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
        # return HttpResponseRedirect('http://localhost:3000/#/recover-pass?token=recover')
        return HttpResponseRedirect('https://brandamooz.ir/#/recover-pass?token=recover')

    except:
        # return HttpResponseRedirect('http://localhost:3000/recover-pass?token=fail')
        return HttpResponseRedirect('https://brandamooz.ir/#/recover-pass?token=fail')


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


class GoogleSignUpView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):
        token = request.data.get('token')
        try:
            # Verify the token using Google's verification API
            idinfo = id_token.verify_oauth2_token(token, google_requests.Request(), settings.GOOGLE_CLIENT_ID)

            if idinfo['iss'] not in ['accounts.google.com', 'https://accounts.google.com']:
                raise ValueError('Wrong issuer.')

            email = idinfo['email']
            first_name = idinfo.get('given_name')
            last_name = idinfo.get('family_name')

            user, created = User.objects.get_or_create(
                email=email,
                defaults={'username': email, 'first_name': first_name, 'last_name': last_name}
            )

            if created:
                # If new user, you can handle any extra steps like sending a welcome email

                return Response({'status': 'Account created successfully!'}, status=status.HTTP_201_CREATED)
            else:
                return Response({'status': 'User already exists.'}, status=status.HTTP_200_OK)

        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
        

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
        
        # Ensure new password matches confirmation
        if data['newPassword'] != data['confirmPassword']:
            return Response({'detail': 'New password and confirmation do not match.'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Update user's password
        user.set_password(data['newPassword'])
    
    # Update other profile fields (if needed)
    user.first_name = data.get('name', user.first_name)
    user.save()
    
    serializer = UserSerializerWithToken(user, many=False)
    return Response(serializer.data)

@api_view(['POST'])
def testEmail(request):
    subject = 'Test Email'
    message = 'This is a test email'
    email_from = 'noreply@metrixz.com'
    recipient_list = ['zshangi@gmail.com']
    try:
        send_mail(subject, message, email_from, recipient_list)
        return Response({'message': 'Email sent successfully'})
    except Exception as e:
        return Response({'message': f'Failed to send email: {str(e)}'}, status=500)
    


@csrf_exempt
def google_login(request):
    import json
    if request.method == "POST":
        body = json.loads(request.body)
        token = body.get("token")

        try:
            # Verify the token with Google
            idinfo = id_token.verify_oauth2_token(token, requests.Request(), settings.GOOGLE_CLIENT_ID)

            # Get user info
            email = idinfo["email"]
            name = idinfo["name"]

            # Check if user exists, create if not
            user, created = User.objects.get_or_create(
                username=email, 
                defaults={"email": email, "first_name": name,  "password" :make_password("Brand@123"),
            "is_active" : True,}
            )
            user_profile, created = UserProfile.objects.get_or_create(user=user)

            # Generate tokens using SimpleJWT
            refresh = RefreshToken.for_user(user)
            access_token = str(refresh.access_token)

            # Prepare the response data
            user_data = {
                "id": user.id,
                "username": user.email,
                "name": user.first_name,
                "token": access_token,  # Send the access token
            }

            return JsonResponse({"message": "User authenticated", "user": user_data}, status=200)

        except ValueError as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Invalid request method"}, status=405)
