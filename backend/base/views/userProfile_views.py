from rest_framework.decorators import api_view, permission_classes
from django.contrib.auth.models import User
from base.models import UserProfile
from base.serializers import UserProfileSerializer
from django.http import JsonResponse
from rest_framework.response import Response
import json


@api_view(['GET'])
def get_user_dashboard_data(request,pk):
    try:
        user_profile = UserProfile.objects.get(user_id = pk)
        serializer = UserProfileSerializer(user_profile, many=False)
        return Response(serializer.data)
    except UserProfile.DoesNotExist:
        return JsonResponse({'error': 'User profile not found'}, status = 404)  

@api_view(['POST'])       
def mark_guide_as_shown(request,pk):
    user_profile = UserProfile.objects.get(user_id = pk)
    user_profile.guide_shown = True
    user_profile.save()
    
    return JsonResponse({'success': True})

@api_view(['POST'])       
def mark_guideAnalysis_as_shown(request,pk):
    user_profile = UserProfile.objects.get(user_id = pk)
    user_profile.guideAnalysis_shown = True
    user_profile.save()
    return JsonResponse({'success': True})

@api_view(['POST'])       
def edit_image(request,pk):
    
    data = json.loads(request.body)
    image = data.get('image')
    user_profile = UserProfile.objects.get(user_id = pk)
    user_profile.image = image  
    user_profile.save()
    
    serializer = UserProfileSerializer(user_profile, many=False)
    return Response(serializer.data)

@api_view(['POST'])       
def edit_userProfile(request,pk):
    
    data = json.loads(request.body)

    user_profile = UserProfile.objects.get(user_id = pk)

    if data.get('firstName'):
        user_profile.firstName = data.get('firstName')

    if data.get('lastName'):
        user_profile.lastName = data.get('lastName')
    
    if data.get('Mobile'):
        user_profile.Mobile = data.get('Mobile')

    if data.get('workPhone'):
        user_profile.workPhone = data.get('workPhone')
 
    if data.get('education'):
        user_profile.education = data.get('education')

    if data.get('jobPosition'):
        user_profile.jobPosition = data.get('jobPosition')

    if data.get('resume'):
        user_profile.resume = data.get('resume')

    if data.get('organization'):
        user_profile.organization = data.get('organization')
    
    if data.get('country'):
        user_profile.country = data.get('country')
    
    if data.get('city'):
        user_profile.city = data.get('city')
    
    if data.get('address'):
        user_profile.address = data.get('address')

    if data.get('professionalBio'):
        user_profile.professionalBio = data.get('professionalBio')
    
    user_profile.save()
    
    serializer = UserProfileSerializer(user_profile, many=False)
    return Response(serializer.data)