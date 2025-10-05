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
def getBrandsByUser(request,pk):
    companies = Company.objects.filter(user_id=pk)
    brand_profiles = BrandProfile.objects.filter(company__in=companies).order_by('-_id')
    serializer = BrandProfileSerializer(brand_profiles, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getBrandById(request,pk):
    brand_profile = BrandProfile.objects.get(_id=pk)
    serializer = BrandProfileSerializer(brand_profile, many=False)
    return Response(serializer.data)

@csrf_exempt
def add_brand_profile(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        company_name = data.get('company_name')
        company_type = data.get('company_type')
        brand_name = data.get('brand_name')
        user_id = data.get('user_id')

        # Find or create the company
        company, created = Company.objects.get_or_create(name=company_name, typeCompany=company_type, user_id=user_id)

        # Check if user has any active brand
        has_active_brand = BrandProfile.objects.filter(company__user_id=user_id, activeBrand=True).exists()

        # Create the brand profile
        brand_profile = BrandProfile.objects.create(
            name=brand_name,
            company=company,
            activeBrand=not has_active_brand  # Set to True if no active brand exists
        )

        # Fetch updated list of brand profiles for the user
        brand_profiles = BrandProfile.objects.filter(company__user_id=user_id).order_by('-_id')
        serialized_brands = [BrandProfileSerializer(brand).data for brand in brand_profiles]

        return JsonResponse({'status': 'success', 'brand_id': brand_profile._id, 'brands': serialized_brands}, status=201)

    return JsonResponse({'error': 'Invalid request'}, status=400)



@csrf_exempt
@api_view(['POST'])
def active_brand(request):
    
    if request.method == 'POST':
        data = json.loads(request.body)
        user_id = data.get('user_id')
        _id = data.get('_id')

        # Update the brand profile
        BrandProfile.objects.filter(company__user_id=user_id).update(activeBrand=False)

        # Activate the specific brand by _id
        brandProfile = BrandProfile.objects.get(_id=_id)
        brandProfile.activeBrand = True
        brandProfile.save()
        
        brand_profiles = BrandProfile.objects.filter(company__user_id=user_id)

   
        # Serialize the brand profiles
        serializer = BrandProfileSerializer(brand_profiles, many=True)
        
        # Return a response with proper rendering context
        return Response(serializer.data)

    return JsonResponse({'error': 'Invalid request'}, status=400)


@csrf_exempt
@api_view(['POST'])
def edit_brand_profile(request):
    
    if request.method == 'POST':
        data = json.loads(request.body)
        company_name = data.get('company_name')
        brand_name = data.get('brand_name')
        user_id = data.get('user_id')
        brand_id = data.get('brand_id')
        company_id = data.get('company_id')
        typeCompany = data.get('typeCompany')

        # Find or update the company
        company = Company.objects.get(_id=company_id)
        company.name = company_name
        company.typeCompany = typeCompany
        company.save()

        # Update the brand profile
        brandProfile = BrandProfile.objects.get(_id=brand_id)
        brandProfile.name = brand_name
        brandProfile.save()

        # Get all brands for the user
        companies = Company.objects.filter(user_id=user_id)
        brand_profiles = BrandProfile.objects.filter(company__in=companies)
        
        # Serialize the brand profiles
        serializer = BrandProfileSerializer(brand_profiles, many=True)
        
        # Return a response with proper rendering context
        return Response(serializer.data)

    return JsonResponse({'error': 'Invalid request'}, status=400)

@api_view(['POST'])
def save_stepOne_brand_profile(request):
    if request.method == 'POST':
        data = request.data
        brandProfileId = data.get('brandProfileId')
        
        try:
            brandprofile = BrandProfile.objects.get(_id=brandProfileId)
        except BrandProfile.DoesNotExist:
            return Response({'error': 'Brand profile not found'}, status=404)

        # 1. Update all fields from the request (safe approach)
        for field, value in data.items():
            if hasattr(brandprofile, field):
                setattr(brandprofile, field, value)

        # 2. Fields that affect percentComplete
        completion_fields = [
            'offering_type', 'business_type', 'business_operation_type', 'industry',
            'years_in_operation',  'employee_count',
            'logo_image', 'resume', 'organization_post_box', 'work_phone',
            'postal_address', 'business_market_description', 'serious_competitors_count', 'currency'
        ]

        filled_count = 0
        for field in completion_fields:
            value = getattr(brandprofile, field)
            if value not in [None, '', []]:
                filled_count += 1

        total_fields = len(completion_fields)
        percent_complete = int((filled_count / total_fields) * 100)
        brandprofile.percentComplete = percent_complete

        brandprofile.save()

        serializer = BrandProfileSerializer(brandprofile, many=False)
        return Response(serializer.data, status=200)

    return Response({'error': 'Invalid request'}, status=400)



@api_view(['POST'])
def confirm_data(request):
    if request.method == 'POST':
        data = request.data
        brandProfileId = data.get('id')
        brandprofile = BrandProfile.objects.get(_id=brandProfileId)
        brandprofile.is_submitted = True
        brandprofile.save()

        serializer = BrandProfileSerializer(brandprofile, many=False)
        return Response(serializer.data, status=200)

    return Response({'error': 'Invalid request'}, status=400)


# @require_http_methods(["DELETE"])
# @login_required
@csrf_exempt
def delete_brand_profile(request, pk):
    brand_profile = BrandProfile.objects.get(_id=pk)

    # # Check if the user has permission to delete the brand profile
    # if request.user != brand_profile.company.owner:  # Adjust this condition based on your permission logic
    #     return JsonResponse({'error': 'You do not have permission to delete this brand profile.'}, status=403)

    brand_profile.delete()
    return JsonResponse({'message': 'Brand profile deleted successfully.'}, status=204)