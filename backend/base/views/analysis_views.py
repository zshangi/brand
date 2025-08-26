from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import BrandProfile,Company,InitialSettingBrand,DataSeries,QuestionOverview,QuestionCommiunications,QuestionSalesProcess,QuestionSystemCapacity,QuestionFeedback,QuestionAffiliateRetails,UserProfile
from base.serializers import BrandProfileSerializer,DataSeriesSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required
import requests
from rest_framework import status
from django.http import JsonResponse
from django.utils.dateparse import parse_date

@csrf_exempt
def initial_setting(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)

        brandIdSelected = data.get('brandIdSelected')
        QA07 = data.get('QA07')
        timeInterval = data.get('timeInterval')
        QA01 = data.get('QA01')
        QA08 = data.get('QA08')
        typeQA07 = data.get('typeQA07')
        user_id = data.get('user_id')

        # Find or create the initial setting
        setting, created = InitialSettingBrand.objects.get_or_create(
            brandprofile_id=brandIdSelected,
            defaults={
                'QA07': QA07,
                'timeInterval': timeInterval,
                'QA01': QA01,
                'QA08' : QA08,
                'typeQA07' : typeQA07,
                'user_id' : user_id
            }
        )

        if not created:
            setting.QA07 = QA07
            setting.timeInterval = timeInterval
            setting.QA01 = QA01
            setting.QA08 = QA08
            setting.typeQA07 = typeQA07
            setting.user_id = user_id
            setting.save()

        return JsonResponse({'status': 'success'}, status=201)

    return JsonResponse({'error': 'Invalid request'}, status=400)

def getInitialSetting(request, pk):
    try:
        initial_setting = InitialSettingBrand.objects.get(brandprofile_id = pk)
        data = {
            'QA07': initial_setting.QA07,
            'typeQA07': initial_setting.typeQA07,
            'QA01': initial_setting.QA01,
            'QA08': initial_setting.QA08,
        }

        return JsonResponse({'status': 'success', 'data': data}, status=200)
    except InitialSettingBrand.DoesNotExist:
        return JsonResponse({'status': 'error', 'message': 'Initial setting not found'}, status=404)

def getInitialSettingbyuser(request, pk):
    try:
        initial_setting = InitialSettingBrand.objects.filter(user_id = pk)
        if (initial_setting):
            data = {
                'isExists':1,
         

            }
        else:
                data = {
            }
        return JsonResponse({'status': 'success', 'data': data}, status=200)
    except InitialSettingBrand.DoesNotExist:
        return JsonResponse({'status': 'error', 'message': 'Initial setting not found'}, status=404)

# Data series

@api_view(http_method_names=['GET'])
def getDataSeries(request):
    dataseries = DataSeries.objects.all()
    serializer = DataSeriesSerializer(dataseries, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getDataSeriesCompletedForAdmin(request):
    dataseries = DataSeries.objects.filter(percentComplete=100)
    serializer = DataSeriesSerializer(dataseries, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getDataSeriesByBrand(request,pk):
    dataseries = DataSeries.objects.filter(brandprofile_id=pk).order_by('-_id')  
    serializer = DataSeriesSerializer(dataseries, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getDataSeriesById(request,pk):
    dataseries = DataSeries.objects.get(_id=pk)
    serializer = DataSeriesSerializer(dataseries, many=False)
    return Response(serializer.data)


@api_view(http_method_names=['GET'])
def getDataSeriesBySubmittedReport(request,pk):
    dataseries = DataSeries.objects.filter(reportSubmit = True,brandprofile_id=pk )
    serializer = DataSeriesSerializer(dataseries, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getDataSeriesCompleted(request, pk):
    # Check if there is any DataSeries with percentComplete == 100 for the given brandprofile
    dataseries_with_100 = DataSeries.objects.filter(brandprofile_id=pk, percentComplete=100).exists()
    
    if dataseries_with_100:
        # Fetch all DataSeries for the brand if at least one has percentComplete == 100
        dataseries = DataSeries.objects.filter(brandprofile_id=pk,percentComplete=100)
        serializer = DataSeriesSerializer(dataseries, many=True)
        return Response(serializer.data)
    else:
        # Return an empty list or a message if no DataSeries with 100% complete found
        return Response({"message": "No DataSeries with 100% completion found for this BrandProfile"}, status=404)


@csrf_exempt
def add_data_series(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            
            brandprofile_id = data.get('brandprofile')
            name = data.get('name')
            start_date_str = data.get('startDate')  # Could be null if using dropdown
            end_date_str = data.get('endDate')

            # Parse dates if provided
            start_date = parse_date(start_date_str) if start_date_str else None
            end_date = parse_date(end_date_str) if end_date_str else None

            # Create new DataSeries
            data_sery = DataSeries.objects.create(
                name=name,
                brandprofile_id=brandprofile_id,
                start_date=start_date,
                end_date=end_date
            )

            # Fetch all series for this brand
            data_series = DataSeries.objects.filter(brandprofile_id=brandprofile_id).order_by('start_date')
            serialized_data_series = [DataSeriesSerializer(ds).data for ds in data_series]

            # Find the earliest (first) series to use as anchor
            first_series = data_series.first()

            first_period = None
            if first_series and first_series.start_date and first_series.end_date:
                period_days = (first_series.end_date - first_series.start_date).days
                first_period = {
                    "start": first_series.start_date.isoformat(),
                    "end": first_series.end_date.isoformat(),
                    "periodDays": period_days
                }

            return JsonResponse({
                'status': 'success',
                'dataseries_id': data_sery._id,
                'dataseries': serialized_data_series,
                'firstPeriod': first_period  # Send anchor period info
            }, status=201)

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Invalid request'}, status=400)


@csrf_exempt
def delete_dataseries(request, pk):
    dataseries = DataSeries.objects.get(_id=pk)

  
    dataseries.delete()
    return JsonResponse({'message': 'dataseries deleted successfully.'}, status=204)


@csrf_exempt
def update_data_series(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        print(data)
        id = data.get('_id')
        name = data.get('name')



        data_series = DataSeries.objects.get(_id =id)
        data_series.name = name
        data_series.save()        

        return JsonResponse({'status': 'success'}, status=201)

        
    return JsonResponse({'error': 'Invalid request'}, status=400)



@csrf_exempt
@api_view(['POST'])
def active_Report_Request(request):
    if request.method == 'POST':
        try:
            data = request.data
            dataseries_id = data.get('id')
            selectedBrand_id = data.get('selectedBrand')

            dataseries = DataSeries.objects.get(_id=dataseries_id)
            dataseries.reportRequest = True
            dataseries.save()

            dataseries = DataSeries.objects.filter(brandprofile_id=selectedBrand_id)
            serializer = DataSeriesSerializer(dataseries, many=True)
            return Response(serializer.data)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    return JsonResponse({"error": "Invalid method"}, status=status.HTTP_405_METHOD_NOT_ALLOWED)



@csrf_exempt
def test(request):
        survey1 = {
                    "QA01": 30,
                    "QA02": 10000000,
                    "QA03": 180,
                    "QA04": 12000000,
                    "QA05": 190,
                    "QA06": 500,
                    "QA07": 13,
                    "QA08": 1
                }
        survey5 = {
                    "QE01": 65,
                    "QE02": 43,
                    "QE03": 30000000,
                    "QE04": 12,
                    "QE05": 0,
                    "QE06": 54,
                    "QE07": 32,
                    "QE08": 27,
                    "QE09": 90,
                    "QE10": 100,
                    "QE11": 54,
                    "QE12": 41000000,
                    "QE13": 30,
                    "QE14": 6050400
                } 
        headers = {
            'content-type': 'application/json',
            'accept': 'application/json'
        }        
        data = requests.post('http://backendapi:8085/survey/growthDeclineInSP/', data=json.dumps({"survey1": survey1, "survey5": survey5}), headers=headers)
        return JsonResponse({'status': 'success' })        

