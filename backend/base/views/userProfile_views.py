from rest_framework.decorators import api_view, permission_classes
from django.contrib.auth.models import User
from base.models import UserProfile
from base.serializers import UserProfileSerializer
from django.http import JsonResponse
from rest_framework.response import Response
import json

@api_view(['GET'])
def get_all_user_data(request):
    try:
        user_profile = UserProfile.objects.all()
        serializer = UserProfileSerializer(user_profile, many=True)
        return Response(serializer.data)
    except UserProfile.DoesNotExist:
        return JsonResponse({'error': 'User profile not found'}, status = 404)  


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
def mark_guideBrands_as_shown(request,pk):
    user_profile = UserProfile.objects.get(user_id = pk)
    user_profile.guideBrands_shown = True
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
def edit_userProfile(request, pk):
    data = json.loads(request.body)
    user_profile = UserProfile.objects.get(user_id=pk)

    fields = [
        'firstName', 'lastName', 'Mobile', 'workPhone', 'education',
        'jobPosition', 'resume', 'organization', 'country', 'city',
        'address', 'professionalBio', 'postBox'
    ]

    for field in fields:
        if field in data and data.get(field):
            setattr(user_profile, field, data.get(field))

    # Calculate profile completion percentage
    completed_fields = 0
    total_fields = len(fields)

    for field in fields:
        if getattr(user_profile, field):
            completed_fields += 1

    percent_complete = int((completed_fields / total_fields) * 100)
    user_profile.percentComplete = percent_complete  # Assuming this field exists in the model

    user_profile.save()

    serializer = UserProfileSerializer(user_profile, many=False)
    return Response(serializer.data)