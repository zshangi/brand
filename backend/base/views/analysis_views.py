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
        user_id = data.get('user_id')

        # Find or create the initial setting
        setting, created = InitialSettingBrand.objects.get_or_create(
            brandprofile_id=brandIdSelected,
            defaults={
                'QA07': QA07,
                'timeInterval': timeInterval,
                'QA01': QA01,
                'QA08' : QA08,
                'user_id' : user_id
            }
        )

        if not created:
            setting.QA07 = QA07
            setting.timeInterval = timeInterval
            setting.QA01 = QA01
            setting.QA08 = QA08
            setting.user_id = user_id
            setting.save()

        return JsonResponse({'status': 'success'}, status=201)

    return JsonResponse({'error': 'Invalid request'}, status=400)

def getInitialSetting(request, pk):
    try:
        initial_setting = InitialSettingBrand.objects.get(brandprofile_id = pk)
        data = {
            'QA07': initial_setting.QA07,
            'timeInterval': initial_setting.timeInterval,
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
def getDataSeriesByBrand(request,pk):
    dataseries = DataSeries.objects.filter(brandprofile_id=pk)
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
        dataseries = DataSeries.objects.filter(brandprofile_id=pk)
        serializer = DataSeriesSerializer(dataseries, many=True)
        return Response(serializer.data)
    else:
        # Return an empty list or a message if no DataSeries with 100% complete found
        return Response({"message": "No DataSeries with 100% completion found for this BrandProfile"}, status=404)

@csrf_exempt
def add_data_series(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        
        brandprofile = data.get('brandprofile')
        name = data.get('name')

        data_sery = DataSeries.objects.create(name=name, brandprofile_id=brandprofile)


        data_series = DataSeries.objects.filter(brandprofile_id =brandprofile)
        serialized_data_series = [DataSeriesSerializer(brand).data for brand in data_series]

        return JsonResponse({'status': 'success', 'dataseries_id': data_sery._id, 'dataseries': serialized_data_series}, status=201)

        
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

# Overview
@csrf_exempt
@api_view(['POST'])
def save_overview(request):
    if request.method == 'POST':
        try:
            data = request.data
            dataseries_id = data.get('dataseries')

            # Find or create the QuestionOverview for the given DataSeries
            obj, created = QuestionOverview.objects.get_or_create(dataseries_id=dataseries_id)

            # Update fields dynamically
            for key, value in data.items():
                if key.startswith('Q') and value is not None:
                    setattr(obj, key, value)

            # Calculate completion percentage for QuestionOverview
            overview_fields = ['QA02','QA02_1','QA03','QA03_1' ,'QA04', 'QA05', 'QA06']
            filled_fields = sum(1 for field in overview_fields if getattr(obj, field))
            total_fields = len(overview_fields)
            obj.percentComplete = int((filled_fields / total_fields) * 100)

            obj.save()

            # Mark the user's chart as shown
            brand_profile = BrandProfile.objects.filter(company__user_id=data.get('userinfo')).first()
            if brand_profile:
                brand_profile.has_dataseries = True
                brand_profile.save()

            # Update the total percentComplete in DataSeries
            dataseries = DataSeries.objects.get(_id=dataseries_id)
 
            # Each of the 6 questionnaires contributes equally
            # You need to retrieve all of them to calculate total percentComplete
            questionnaires = [
                QuestionOverview.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionCommiunications.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionAffiliateRetails.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSalesProcess.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSystemCapacity.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionFeedback.objects.filter(dataseries_id=dataseries_id).first(),
            ]

            # Safely sum up the percentComplete of each questionnaire (0 if not present)
            total = sum(q.percentComplete if q and q.percentComplete else 0 for q in questionnaires)
            dataseries.percentComplete = int(total / 6)
            dataseries.save()

            serializer = DataSeriesSerializer(dataseries)
            return Response(serializer.data, status=status.HTTP_200_OK)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    return JsonResponse({"error": "Invalid method"}, status=status.HTTP_405_METHOD_NOT_ALLOWED)


@csrf_exempt
@api_view(['POST'])
def save_commiunications(request):
    if request.method == 'POST':
        try:
            data = request.data
            dataseries_id = data.get('dataseries')

            if not dataseries_id:
                return JsonResponse({"error": "Missing dataseries ID"}, status=400)

            # Get or create the communication entry
            obj, created = QuestionCommiunications.objects.get_or_create(dataseries_id=dataseries_id)

            # Update all QB fields dynamically
            for key, value in data.items():
                if key.startswith('QB') and value != "":
                    setattr(obj, key, value)

            # Fields relevant to percentComplete calculation
            comm_fields = ['QB18', 'QB19', 'QB20', 'QB21', 'QB22', 'QB23', 'QB24', 'QB57']

            filled_fields = 0
            for field in comm_fields:
                value = getattr(obj, field, None)
                if isinstance(value, str) and value.strip():
                    filled_fields += 1
                elif value not in [None, ""]:
                    filled_fields += 1

            obj.percentComplete = int((filled_fields / len(comm_fields)) * 100)
            obj.save()

            # Recalculate total percentComplete for DataSeries
            dataseries = DataSeries.objects.get(_id=dataseries_id)

            questionnaires = [
                QuestionOverview.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionCommiunications.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionAffiliateRetails.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSalesProcess.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSystemCapacity.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionFeedback.objects.filter(dataseries_id=dataseries_id).first(),
            ]

            total_complete = sum(q.percentComplete or 0 for q in questionnaires)
            dataseries.percentComplete = int(total_complete / 6)
            dataseries.save()

            serializer = DataSeriesSerializer(dataseries)
            return Response(serializer.data, status=200)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Invalid method"}, status=405)

@csrf_exempt
@api_view(['POST'])
def save_affiliateretails(request):
    if request.method == 'POST':
        try:
            data = request.data
            dataseries_id = data.get('dataseries')

            # Get or create the affiliate retail questionnaire entry
            obj, created = QuestionAffiliateRetails.objects.get_or_create(dataseries_id=dataseries_id)

            # Dynamically update all QB fields
            for key, value in data.items():
                if key.startswith('QB'):
                    if value == "":
                        continue
                    setattr(obj, key, value)

            # Calculate percentComplete for QuestionAffiliateRetails
            affiliate_fields = [
                'QB25', 'QB32', 
                'QB39', 'QB46', 
                'QB51'
            ]

            filled_fields = sum(
                1 for field in affiliate_fields
                if getattr(obj, field) not in [None, '', 0]
            )
            total_fields = len(affiliate_fields)
            obj.percentComplete = int((filled_fields / total_fields) * 100)

            obj.save()

            # Recalculate DataSeries completion from all questionnaires
            dataseries = DataSeries.objects.get(_id=dataseries_id)

            questionnaires = [
                QuestionOverview.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionCommiunications.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionAffiliateRetails.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSalesProcess.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSystemCapacity.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionFeedback.objects.filter(dataseries_id=dataseries_id).first(),
            ]

            total_completion = sum(q.percentComplete if q and q.percentComplete else 0 for q in questionnaires)
            dataseries.percentComplete = int(total_completion / 6)
            dataseries.save()

            serializer = DataSeriesSerializer(dataseries)
            return Response(serializer.data, status=status.HTTP_200_OK)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    return JsonResponse({"error": "Invalid method"}, status=status.HTTP_405_METHOD_NOT_ALLOWED)


@csrf_exempt
def save_salesprocess(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            dataseries = data.get('dataseries')

            # Check if object exists, otherwise create a new one
            obj = QuestionSalesProcess.objects.filter(dataseries_id=dataseries).first()
            if obj is None:
                obj = QuestionSalesProcess(dataseries_id=dataseries)
            
            # Update fields based on incoming data
            if data.get('QC01'):
                obj.QC01 = data.get('QC01')
            if data.get('QC02'):
                obj.QC02 = data.get('QC02')
            if data.get('QC03'):
                obj.QC03 = data.get('QC03')
            if data.get('QC04'):
                obj.QC04 = data.get('QC04')
            if data.get('QC05'):
                obj.QC05 = data.get('QC05')
            if data.get('QC06'):
                obj.QC06 = data.get('QC06')
            if data.get('QC07'):
                obj.QC07 = data.get('QC07')
                
            if data.get('QC08_email'):
                obj.QC08_email = data.get('QC08_email')
            if data.get('QC09_email'):
                obj.QC09_email = data.get('QC09_email')
            if data.get('QC10_email'):
                obj.QC10_email = data.get('QC10_email')
            if data.get('QC11_email'):
                obj.QC11_email = data.get('QC11_email')
            if data.get('QC12_email'):
                obj.QC12_email = data.get('QC12_email')

            if data.get('QC08_virtualMessanger'):
                obj.QC08_virtualMessanger = data.get('QC08_virtualMessanger')
            if data.get('QC09_virtualMessanger'):
                obj.QC09_virtualMessanger = data.get('QC09_virtualMessanger')
            if data.get('QC10_virtualMessanger'):
                obj.QC10_virtualMessanger = data.get('QC10_virtualMessanger')
            if data.get('QC11_virtualMessanger'):
                obj.QC11_virtualMessanger = data.get('QC11_virtualMessanger')
            if data.get('QC12_virtualMessanger'):
                obj.QC12_virtualMessanger = data.get('QC12_virtualMessanger')        

            if data.get('QC08_tel'):
                obj.QC08_tel = data.get('QC08_tel')
            if data.get('QC09_tel'):
                obj.QC09_tel = data.get('QC09_tel')
            if data.get('QC10_tel'):
                obj.QC10_tel = data.get('QC10_tel')
            if data.get('QC11_tel'):
                obj.QC11_tel = data.get('QC11_tel')
            if data.get('QC12_tel'):
                obj.QC12_tel = data.get('QC12_tel')

            if data.get('QC08_sms'):
                obj.QC08_sms = data.get('QC08_sms')
            if data.get('QC09_sms'):
                obj.QC09_sms = data.get('QC09_sms')
            if data.get('QC10_sms'):
                obj.QC10_sms = data.get('QC10_sms')
            if data.get('QC11_sms'):
                obj.QC11_sms = data.get('QC11_sms')
            if data.get('QC12_sms'):
                obj.QC12_sms = data.get('QC12_sms')

            if data.get('QC08_socialMedia'):
                obj.QC08_socialMedia = data.get('QC08_socialMedia')
            if data.get('QC09_socialMedia'):
                obj.QC09_socialMedia = data.get('QC09_socialMedia')
            if data.get('QC10_socialMedia'):
                obj.QC10_socialMedia = data.get('QC10_socialMedia')
            if data.get('QC11_socialMedia'):
                obj.QC11_socialMedia = data.get('QC11_socialMedia')
            if data.get('QC12_socialMedia'):
                obj.QC12_socialMedia = data.get('QC12_socialMedia')

            if data.get('QC08_siteForm'):
                obj.QC08_siteForm = data.get('QC08_siteForm')
            if data.get('QC09_siteForm'):
                obj.QC09_siteForm = data.get('QC09_siteForm')
            if data.get('QC10_siteForm'):
                obj.QC10_siteForm = data.get('QC10_siteForm')
            if data.get('QC11_siteForm'):
                obj.QC11_siteForm = data.get('QC11_siteForm')
            if data.get('QC12_siteForm'):
                obj.QC12_siteForm = data.get('QC12_siteForm')

            if data.get('QC08_other'):
                obj.QC08_other = data.get('QC08_other')
            if data.get('QC09_other'):
                obj.QC09_other = data.get('QC09_other')
            if data.get('QC10_other'):
                obj.QC10_other = data.get('QC10_other')
            if data.get('QC11_other'):
                obj.QC11_other = data.get('QC11_other')
            if data.get('QC12_other'):
                obj.QC12_other = data.get('QC12_other')
            dataseries_id = data.get('dataseries')
           
            # Calculate percentComplete for QuestionAffiliateRetails
            
            affiliate_fields = [
                'QC01', 'QC02', 
                'QC03', 'QC04', 
                'QC05', 'QC06',
                'QC07'
            ]

            filled_fields = sum(
                1 for field in affiliate_fields
                if getattr(obj, field) not in [None, '', 0]
            )
            total_fields = len(affiliate_fields)
            obj.percentComplete = int((filled_fields / total_fields) * 100)

            obj.save()

            # Recalculate DataSeries completion from all questionnaires
            dataseries = DataSeries.objects.get(_id=dataseries_id)

            questionnaires = [
                QuestionOverview.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionCommiunications.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionAffiliateRetails.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSalesProcess.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionSystemCapacity.objects.filter(dataseries_id=dataseries_id).first(),
                QuestionFeedback.objects.filter(dataseries_id=dataseries_id).first(),
            ]

            total_completion = sum(q.percentComplete if q and q.percentComplete else 0 for q in questionnaires)
            dataseries.percentComplete = int(total_completion / 6)
            dataseries.save()

            serializer = DataSeriesSerializer(dataseries)
            return Response(serializer.data, status=status.HTTP_200_OK)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    return JsonResponse({"error": "Invalid method"}, status=status.HTTP_405_METHOD_NOT_ALLOWED)



@csrf_exempt
def save_systemcapacity(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            dataseries_id = data.get('dataseries')
            if not dataseries_id:
                return JsonResponse({"error": "dataseries is required"}, status=400)

            # Get or create the QuestionSystemCapacity instance
            obj, created = QuestionSystemCapacity.objects.get_or_create(dataseries_id=dataseries_id)
            print( data.get('dataseries'))
            # Update fields if provided
            for field in ['QD01', 'QD02', 'QD03', 'QD04', 'QD05','QD06']:
                if field in data:
                    setattr(obj, field, data[field])

            # Recalculate percentComplete for QuestionSystemCapacity
            total_fields = 4
            filled_fields = sum(1 for field in ['QD01','QD03','QD05','QD06'] if getattr(obj, field))
            obj.percentComplete = int((filled_fields / total_fields) * 100)
            obj.save()

            # Update the DataSeries percentComplete based on this questionnaire
            dataseries = DataSeries.objects.get(_id=dataseries_id)

            # Check if this is the first time it reaches 100% to avoid overcounting
            if obj.percentComplete == 100:
                # Check if this section wasn't previously completed
                previously_complete = QuestionSystemCapacity.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists()
                # Count how many of the 6 questionnaires are complete
                complete_sections = 0
                complete_sections += int(QuestionOverview.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionCommiunications.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionAffiliateRetails.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionSalesProcess.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionSystemCapacity.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionFeedback.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())

                dataseries.percentComplete = int((complete_sections / 6) * 100)
                dataseries.save()

            serializer = DataSeriesSerializer(dataseries)
            return JsonResponse(serializer.data, status=200)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Invalid method"}, status=405)

@csrf_exempt
def save_feedback(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            dataseries_id = data.get('dataseries')
            if not dataseries_id:
                return JsonResponse({"error": "dataseries is required"}, status=400)

            # Get or create the QuestionFeedback instance
            obj, created = QuestionFeedback.objects.get_or_create(dataseries_id=dataseries_id)

            # Update fields if present
            for field in [
                'QE01', 'QE02', 'QE03', 'QE04', 'QE05', 'QE06', 'QE07', 'QE08',
                'QE09', 'QE10', 'QE11', 'QE12', 'QE13', 'QE14', 'QE15', 'QE15_type', 'QE16'
            ]:
                if field in data:
                    setattr(obj, field, data[field])

            # Recalculate percentComplete
            total_fields = 17
            filled_fields = 0
            for field in [
                'QE01', 'QE02', 'QE03', 'QE04', 'QE05', 'QE06', 'QE07', 'QE08',
                'QE09', 'QE10', 'QE11', 'QE12', 'QE13', 'QE14', 'QE15', 'QE15_type', 'QE16'
            ]:
                value = getattr(obj, field)
                if isinstance(value, int):
                    if value != 0 and value is not None:
                        filled_fields += 1
                elif isinstance(value, str):
                    if value.strip():
                        filled_fields += 1

            obj.percentComplete = int((filled_fields / total_fields) * 100)
            obj.save()

            # Update DataSeries completion if necessary
            dataseries = DataSeries.objects.get(_id=dataseries_id)

            if obj.percentComplete == 100:
                complete_sections = 0
                complete_sections += int(QuestionOverview.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionCommiunications.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionAffiliateRetails.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionSalesProcess.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionSystemCapacity.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())
                complete_sections += int(QuestionFeedback.objects.filter(dataseries_id=dataseries_id, percentComplete=100).exists())

                dataseries.percentComplete = int((complete_sections / 6) * 100)
                dataseries.save()

            serializer = DataSeriesSerializer(dataseries)
            return JsonResponse(serializer.data, status=200)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Invalid method"}, status=405)

# chartdata
@csrf_exempt
def fastapi(request, pk):
    params = {}
    survey2 = {}
    I2_params = []
    I4_params = []
    I5_params = []
    I33_params = []
    I26_params = []
    I34_params = []
    I36_params = []
    I9_params = []
    I10_params = []
    I11_params  = []
    I12_params = []
    I13_I20_params = []
    I31_params = []
    I28_params = []
    I32_params = []
    I37_params = []


    overview = QuestionOverview.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100).first()
    overviews = QuestionOverview.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100)
    communication = QuestionCommiunications.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100).first()
    communications = QuestionCommiunications.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100)
    feedback = QuestionFeedback.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100).first()
    feedbacks = QuestionFeedback.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100)
    salesProcesses = QuestionSalesProcess.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100)
    salesProcess = QuestionSalesProcess.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100).first()
    affiliateRetails = QuestionAffiliateRetails.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100)
    affiliateRetail = QuestionAffiliateRetails.objects.filter(dataseries__brandprofile_id=pk,percentComplete=100).first()


    # Fetch initial settings
    initial_setting = InitialSettingBrand.objects.filter(brandprofile_id=pk).first()
    if initial_setting:
        QA01 = initial_setting.QA01
        QA07 = initial_setting.QA07
        QA08 = initial_setting.QA08
    else:
        QA01 = 180
        QA07 = 30
        QA08 = 2
    
    # Fetch overview details
    if overview:
        QA02 = overview.QA02
        QA03 = overview.QA03
        QA04 = overview.QA04
        QA05 = overview.QA05
        QA06 = overview.QA06
    else:
        QA02 = 40000000
        QA03 = 32
        QA04 = 8
        QA05 = 43
        QA06 = 12

    # Create survey1 data
    survey1 = {
        "QA01": QA01,
        "QA02": QA02,
        "QA03": QA03,
        "QA04": QA04,
        "QA05": QA05,
        "QA06": QA06,
        "QA07": QA07,
        "QA08": 0
    }
    
    if communication and affiliateRetail:
        survey2 = {
        "QB01": communication.QB01 ,
        "QB02": communication.QB02,
        "QB03": communication.QB03,
        "QB04": communication.QB04,
        "QB05": communication.QB05,
        "QB06": communication.QB06,
        "QB07": communication.QB07,
        "QB08": communication.QB08,
        "QB09": communication.QB09,
        "QB10": communication.QB10,
        "QB11": communication.QB11,
        "QB12": communication.QB12,
        "QB13": communication.QB13,
        "QB14": communication.QB14,
        "QB15": communication.QB15,
        "QB16": communication.QB16,
        "QB17": communication.QB17,
        "QB18": communication.QB18,
        "QB19": communication.QB19,
        "QB20": communication.QB20,
        "QB21": communication.QB21,
        "QB22": communication.QB22,
        "QB23": communication.QB23,
        "QB24": communication.QB24,
        "QB25": 0,
        "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
        "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
        "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
        "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
        "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
        "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
        "QB32": 0,
        "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
        "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
        "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
        "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
        "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
        "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
        "QB39": 0,
        "QB40": affiliateRetail.QB40,
        "QB41": affiliateRetail.QB41,
        "QB42": affiliateRetail.QB42,
        "QB43": affiliateRetail.QB43,
        "QB44": affiliateRetail.QB44,
        "QB45": affiliateRetail.QB45,
        "QB46": affiliateRetail.QB46,
        "QB47": affiliateRetail.QB47

        }
    else:
        survey2 ={
        "QB01": 10000000 ,
        "QB02": 20000000,
        "QB03": 50000000,
        "QB04": 60000000,
        "QB05": 70000000,
        "QB06": 80000000,
        "QB07": 90000000,
        "QB08": 20000000,
        "QB09": 30000000,
        "QB10": 40000000,
        "QB11": 50000000,
        "QB12": 60000000,
        "QB13": 70000000,
        "QB14": 80000000,
        "QB15": 90000000,
        "QB16": 20000000,
        "QB17": 30000000,
        "QB18": 40000000,
        "QB19": 30000000,
        "QB20": 30000000,
        "QB21": 90000000,
        "QB22": 30000000,
        "QB23": 30000000,
        "QB24": 30000000,
        "QB25": 0,
        "QB26": 30000000,
        "QB27": 30000000,
        "QB28": 30000000,
        "QB29": 30000000,
        "QB30": 30000000,
        "QB31": 30000000,
        "QB32": 0,
        "QB33": 30000000,
        "QB34": 30000000,
        "QB35": 30000000,
        "QB36": 30000000,
        "QB37": 30000000,
        "QB38": 30000000,
        "QB39": 0,
        "QB40": 30000000,
        "QB41": 30000000,
        "QB42": 30000000,
        "QB43": 30000000,
        "QB44": 30000000,
        "QB45": 30000000,
        "QB46": 30000000,
        "QB47": 100000000

        }
    
    if feedback:
        survey5 ={
        "QE01": feedback.QE01,
        "QE02": feedback.QE02,
        "QE03": feedback.QE03,
        "QE04": feedback.QE04,
        "QE05": feedback.QE05,
        "QE06": feedback.QE06,
        "QE07": feedback.QE07,
        "QE08": feedback.QE08,
        "QE09": feedback.QE09,
        "QE10": feedback.QE10,
        "QE11": feedback.QE11,
        "QE12": feedback.QE12,
        "QE13": feedback.QE13,
        "QE14": feedback.QE14
        }
    else:
        survey5 ={
        "QE01": 5,
        "QE02": 10,
        "QE03": 30000000,
        "QE04": 7,
        "QE05": 10,
        "QE06": 1,
        "QE07": 6,
        "QE08": 7,
        "QE09": 8,
        "QE10": 2,
        "QE11": 7,
        "QE12": 12000000,
        "QE13": 8,
        "QE14": 45000000       
        }
    if salesProcess:
        survey3 = {
            "QC01": salesProcess.QC01,
            "QC02": salesProcess.QC02,
            "QC03": salesProcess.QC03,
            "QC04": salesProcess.QC04,
            "QC05": salesProcess.QC05,
            "QC06": salesProcess.QC06,
            "QC07": salesProcess.QC07,
            "QC08": 0,
            "QC09": 0,
            "QC10": 0,
            "QC11": 0,
            "QC12": 0,
            "QC13": 0   
        }
    else:
        survey3 ={
        "QC01": 25,
        "QC02": 20,
        "QC03": 12,
        "QC04": 54,
        "QC05": 7,
        "QC06": 220,
        "QC07": 189,
        "QC08": 1,
        "QC09": 430,
        "QC10": 120,
        "QC11": 89,
        "QC12": 54,
        "QC13": 34
        }

      
    # Prepare headers for the API call
    headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
    
      #  I37 ********************************************************************************************    
    if overviews.exists() and salesProcesses.exists():
        for overview, sales_process in zip(overviews, salesProcesses):
            survey1 = {
                "QA01": QA01,
                "QA02": overview.QA02,
                "QA03": overview.QA03,
                "QA04": overview.QA04,
                "QA05": overview.QA05,
                "QA06": overview.QA06,
                "QA07": QA07,
                "QA08": 0
            }
            # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }

            # Combine survey2 and survey3 into one payload
            clue_Capital_data = {
                "survey1": survey1,
                "survey3": survey3
            }

            # Make POST request to FastAPI
            I37_response = requests.post(
                'http://backendapi:8085/survey/averageOrderValue',
                data=json.dumps(clue_Capital_data),
                headers=headers
            )

            if I37_response.status_code == 200:
                I37_response_data = I37_response.json()  # Convert the response to JSON
                I37_value = I37_response_data.get('I37', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I37_params.append({
                    "datasery": sales_process.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I37": I37_value,
                })
            else:
                I37_params = [
                    {"datasery": "summer- 2024", 
                    "I37": 3000000},
                    {"datasery": "spring- 2024", 
                    "I37": 2000000},
                    {"datasery": "winter- 2024", 
                    "I37": 5000000},
                    ]
    else:
        I37_params = [
        {"datasery": "summer- 2024", 
        "I37": 3000000},
        {"datasery": "spring- 2024", 
        "I37": 2000000},
        {"datasery": "winter- 2024", 
        "I37": 5000000},
        ]
    
    
        # End I37 ********************************************************************************************    
    
        
    
    #  I27 ********************************************************************************************    
    brand_Network_In_Market_data = {
    "survey1": survey1,
    "survey3":survey3,
    "survey5": survey5
    }
    if overview and salesProcess and feedback:
        I27_response = requests.post(
            'http://backendapi:8085/survey/brandNetworkInMarket',
            data=json.dumps(brand_Network_In_Market_data),
            headers=headers
        )
        if I27_response.status_code == 200:
            I27_response_data = I27_response.json()  
            I27_value = I27_response_data.get('I27', None)  
    else:
        I27_value = ''

    
    
    # Percent I27
    # Ensure both have at least two items
    overviews_last_two = QuestionOverview.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    feedbacks_last_two = QuestionFeedback.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    selseprocess_last_two = QuestionSalesProcess.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]

    if overviews_last_two.count() == 2 and feedbacks_last_two.count() == 2 and selseprocess_last_two.count() == 2:
        previous_I27_grow = None
        last_I27_grow = None


        for overview, feedback, salesprocess in zip(overviews_last_two, feedbacks_last_two,selseprocess_last_two):
            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }
            survey1 = {

                "QA01": QA01,
                "QA02": overview.QA02,
                "QA03": overview.QA03,
                "QA04": overview.QA04,
                "QA05": overview.QA05,
                "QA06": overview.QA06,
                "QA07": QA07,
                "QA08": 0
            }
            survey3 = {
                "QC01": salesprocess.QC01,
                "QC02": salesprocess.QC02,
                "QC03": salesprocess.QC03,
                "QC04": salesprocess.QC04,
                "QC05": salesprocess.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }
            brandNetworkInMarket_data = {
                "survey1" : survey1,
                "survey3" : survey3,
                "survey5" : survey5
            }
            I27_response = requests.post(
                'http://backendapi:8085/survey/brandNetworkInMarket',
                data=json.dumps(brandNetworkInMarket_data),
                headers=headers
            )
            if I27_response.status_code == 200:
                I27_response_data = I27_response.json()
                current_I27_grow = I27_response_data.get('I27', 0)
                

                # Shift the previous value to keep track of the last two
                if last_I27_grow is not None:
                    previous_I27_grow = last_I27_grow
                last_I27_grow = current_I27_grow

        # Calculate the growth or decline percentage
        if previous_I27_grow is not None and last_I27_grow is not None:
            if previous_I27_grow != 0:  # Prevent division by zero
                growth_or_decline_percentage = ((last_I27_grow - previous_I27_grow) / previous_I27_grow) * 100
                if growth_or_decline_percentage > 0:
                    I27_grow = f"+{growth_or_decline_percentage:.2f}"
                elif growth_or_decline_percentage < 0:
                    I27_grow = f"-{abs(growth_or_decline_percentage):.2f}"
                else:
                    I27_grow = 0
            else:
                I27_grow = 0
        else:
            I27_grow = 0
    else:
        I27_grow = 0

    
    # End I27 ********************************************************************************************    

    # I1 ************************************************************************************************
    if overview:
        I1_response = requests.post(
            'http://backendapi:8085/survey/speedSalesCycle', 
            data=json.dumps(survey1), 
            headers=headers
        )
        if I1_response:

            if I1_response.status_code == 200:
                I1_response_data = I1_response.json()  # Convert the response body to JSON
                I1_value = I1_response_data.get('I1', None)  # Get 'I2' from the response if it exists
            else: 
                I1_value = ''

    else:
        I1_value = ''

    # End I1 ************************************************************************************************


    # I2 ************************************************************************************************
    if communications.exists() and survey1 and affiliateRetail:
        for communication in communications:

            lead_sales_cycle_data = {
            "survey1":  {
                "QA01": QA01,
                "QA02": overview.QA02,
                "QA03": overview.QA03,
                "QA04": overview.QA04,
                "QA05": overview.QA05,
                "QA06": overview.QA06,
                "QA07": QA07,
                "QA08": 0
            },
            "survey2": {
                "QB01": communication.QB01,
                "QB02": communication.QB02,
                "QB03": communication.QB03,
                "QB04": communication.QB04,
                "QB05": communication.QB05,
                "QB06": communication.QB06,
                "QB07": communication.QB07,
                "QB08": communication.QB08,
                "QB09": communication.QB09,
                "QB10": communication.QB10,
                "QB11": communication.QB11,
                "QB12": communication.QB12,
                "QB13": communication.QB13,
                "QB14": communication.QB14,
                "QB15": communication.QB15,
                "QB16": communication.QB16,
                "QB17": communication.QB17,
                "QB18": communication.QB18,
                "QB19": communication.QB19,
                "QB20": communication.QB20,
                "QB21": communication.QB21,
                "QB22": communication.QB22,
                "QB23": communication.QB23,
                "QB24": communication.QB24,
                "QB25": 0,
                "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
                "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
                "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
                "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
                "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
                "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
                "QB32": 0,
                "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
                "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
                "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
                "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
                "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
                "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
                "QB39": 0,
                "QB40": affiliateRetail.QB40,
                "QB41": affiliateRetail.QB41,
                "QB42": affiliateRetail.QB42,
                "QB43": affiliateRetail.QB43,
                "QB44": affiliateRetail.QB44,
                "QB45": affiliateRetail.QB45,
                "QB46": affiliateRetail.QB46,
                "QB47": affiliateRetail.QB47
                }
            }
            I2_response = requests.post(
                'http://backendapi:8085/survey/leadSalesCycle',
                data=json.dumps(lead_sales_cycle_data),
                headers=headers
            )
            if I2_response.status_code == 200:
                I2_response_data = I2_response.json()  # Convert the response body to JSON
                I2_value = I2_response_data.get('I2', None)  # Get 'I2' from the response if it exists

                # Append the result to I2_params
                I2_params.append({
                    "datasery": communication.dataseries.name,  # Assuming there's a name field
                    "I2": I2_value,
                })
            else:
                I2_params = [
                {"datasery": "2023", 
                "I2": 3000000},
                {"datasery": "s2024", 
                "I2": 2000000},
                {"datasery": "2025", 
                "I2": 5000000},
                ]
                
    else:
        I2_params = [
            {"datasery": "2023", 
                "I2": 3000000},
                {"datasery": "s2024", 
                "I2": 2000000},
                {"datasery": "2025", 
                "I2": 5000000},
        ]
        
    # End I2 ************************************************************************************************
      

    # I3 *****************************************************************************************************
    salesEffectCoefficient_data = {
    "survey1": survey1,
    "survey2": survey2,
    "survey5": survey5
    }
    if overview and communication and feedback :
        I3_response = requests.post(
            'http://backendapi:8085/survey/salesEffectCoefficient', 
            data=json.dumps(salesEffectCoefficient_data), 
            headers=headers
        )
        if I3_response.status_code == 200:
            I3_response_data = I3_response.json()  # Convert the response body to JSON
            I3_value = I3_response_data.get('I3', None) 
        else:
            I3_value = '20'
    else :
        I3_value = ''
    # END Fetch I3 data ******************************************************************************************
    
    
    
    # I4 *********************************************************************************************************
    if communications.exists() and salesProcesses.exists():
        for communication, sales_process in zip(communications, salesProcesses):
            survey2 = {
                "QB01": communication.QB01,
                "QB02": communication.QB02,
                "QB03": communication.QB03,
                "QB04": communication.QB04,
                "QB05": communication.QB05,
                "QB06": communication.QB06,
                "QB07": communication.QB07,
                "QB08": communication.QB08,
                "QB09": communication.QB09,
                "QB10": communication.QB10,
                "QB11": communication.QB11,
                "QB12": communication.QB12,
                "QB13": communication.QB13,
                "QB14": communication.QB14,
                "QB15": communication.QB15,
                "QB16": communication.QB16,
                "QB17": communication.QB17,
                "QB18": communication.QB18,
                "QB19": communication.QB19,
                "QB20": communication.QB20,
                "QB21": communication.QB21,
                "QB22": communication.QB22,
                "QB23": communication.QB23,
                "QB24": communication.QB24,
                "QB25": 0,
                "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
                "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
                "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
                "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
                "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
                "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
                "QB32": 0,
                "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
                "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
                "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
                "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
                "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
                "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
                "QB39": 0,
                "QB40": affiliateRetail.QB40,
                "QB41": affiliateRetail.QB41,
                "QB42": affiliateRetail.QB42,
                "QB43": affiliateRetail.QB43,
                "QB44": affiliateRetail.QB44,
                "QB45": affiliateRetail.QB45,
                "QB46": affiliateRetail.QB46,
                "QB47": affiliateRetail.QB47
                }

            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }

            Sales_Cost_Capita_data = {
                "survey2": survey2,
                "survey3": survey3
            }

            # Make POST request to FastAPI
            I4_response = requests.post(
                'http://backendapi:8085/survey/SalesCostCapita',
                data=json.dumps(Sales_Cost_Capita_data),
                headers=headers
            )

            if I4_response.status_code == 200:
                I4_response_data = I4_response.json()  # Convert the response to JSON
                I4_value = I4_response_data.get('I4', None)  # Get 'I4' from the response

                I4_params.append({
                    "datasery": communication.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I4": I4_value,
                })
            else:
                # Handle errors or failed requests
                print(f"Error in FastAPI request: {I4_response.status_code}")
    else:
        I4_params = [
        {"datasery": "summer- 2024", 
        "I4": 3000000},
        {"datasery": "spring- 2024", 
        "I4": 2000000},
        {"datasery": "winter- 2024", 
        "I4": 5000000},
        ]
    # End I4 ********************************************************************************************   

   # I40 *********************************************************************************************************
    I40_value = 0
    customerCancellationRate_data = {
    "Survey1": survey1,
    "survey2": survey2
    }
    I40_response = requests.post(
        'http://backendapi:8085/survey/productivityRatio',
        data=json.dumps(customerCancellationRate_data),
        headers=headers
    )
    if I40_response.status_code == 200:
        I40_response_data = I40_response.json()  
        I40_value = I40_response_data.get('I40', None)  
    else:
        I40_value = 30

    
    
    # Percent I40
    # Ensure both have at least two items
    overviews_last_two = QuestionOverview.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    communication_last_two = QuestionCommiunications.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    if communication_last_two.count() == 2 and overviews_last_two.count() == 2:
        previous_I40_grow = None
        last_I40_grow = None


        for overview, communication in zip(overviews_last_two, communication_last_two):
            survey1 = {
                "QA01": QA01,
                "QA02": overview.QA02,
                "QA03": overview.QA03,
                "QA04": overview.QA04,
                "QA05": overview.QA05,
                "QA06": overview.QA06,
                "QA07": QA07,
                "QA08": 0
            }
            survey2 = {
                "QB01": communication.QB01,
                "QB02": communication.QB02,
                "QB03": communication.QB03,
                "QB04": communication.QB04,
                "QB05": communication.QB05,
                "QB06": communication.QB06,
                "QB07": communication.QB07,
                "QB08": communication.QB08,
                "QB09": communication.QB09,
                "QB10": communication.QB10,
                "QB11": communication.QB11,
                "QB12": communication.QB12,
                "QB13": communication.QB13,
                "QB14": communication.QB14,
                "QB15": communication.QB15,
                "QB16": communication.QB16,
                "QB17": communication.QB17,
                "QB18": communication.QB18,
                "QB19": communication.QB19,
                "QB20": communication.QB20,
                "QB21": communication.QB21,
                "QB22": communication.QB22,
                "QB23": communication.QB23,
                "QB24": communication.QB24,
                "QB25": 0,
                "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
                "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
                "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
                "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
                "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
                "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
                "QB32": 0,
                "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
                "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
                "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
                "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
                "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
                "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
                "QB39": 0,
                "QB40": affiliateRetail.QB40,
                "QB41": affiliateRetail.QB41,
                "QB42": affiliateRetail.QB42,
                "QB43": affiliateRetail.QB43,
                "QB44": affiliateRetail.QB44,
                "QB45": affiliateRetail.QB45,
                "QB46": affiliateRetail.QB46,
                "QB47": affiliateRetail.QB47
                },
            effective_Sales_System_data = {
                "survey1" : survey1,
                "survey2" : survey2
            }
            I40_response = requests.post(
                'http://backendapi:8085/survey/productivityRatio',
                data=json.dumps(effective_Sales_System_data),
                headers=headers
            )
            if I40_response.status_code == 200:
                I40_response_data = I40_response.json()
                current_I40_grow =I40_response_data.get('I40', 0)
                

                # Shift the previous value to keep track of the last two
                if last_I40_grow is not None:
                    previous_I40_grow = last_I40_grow
                last_I40_grow = current_I40_grow

        # Calculate the growth or decline percentage
        if previous_I40_grow is not None and last_I40_grow is not None:
            if previous_I40_grow != 0:  # Prevent division by zero
                growth_or_decline_percentage = ((last_I40_grow - previous_I40_grow) / previous_I40_grow) * 100
                if growth_or_decline_percentage > 0:
                    I40_grow = f"+{growth_or_decline_percentage:.2f}"
                elif growth_or_decline_percentage < 0:
                    I40_grow = f"-{abs(growth_or_decline_percentage):.2f}"
                else:
                    I40_grow = 0
            else:
                I40_grow = 0
        else:
            I40_grow = 0
    else:
        I40_grow = 0
    
    # End I40 ********************************************************************************************        
    

    # I5 *********************************************************************************************************
    
    if feedbacks.exists() :
        for feedback in  feedbacks:
            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }


            I5_response = requests.post(
                'http://backendapi:8085/survey/customerChurnRate',
                data=json.dumps(survey5),
                headers=headers
            )

            if I5_response.status_code == 200:
                I5_response_data = I5_response.json()  
                I5_value = I5_response_data.get('I5', None)  

                I5_params.append({
                    "datasery": feedback.dataseries.name, 
                    "I5": I5_value,
                })
            else:
                I5_params = [
                {"datasery": "summer- 2024", 
                "I5": 3000000},
                {"datasery": "spring- 2024", 
                "I5": 2000000},
                {"datasery": "winter- 2024", 
                "I5": 5000000},
                ]
    else:
        I5_params = [
        {"datasery": "summer- 2024", 
        "I5": 3000000},
        {"datasery": "spring- 2024", 
        "I5": 2000000},
        {"datasery": "winter- 2024", 
        "I5": 5000000},
        ]
    # End I5 ********************************************************************************************    



    # I6 *********************************************************************************************************
    growth_Decline_InSP_data = {
    "survey1": survey1,
    "survey5": survey5
    }
    if overview and feedback:
        print("overview exists")
        print("feedback exists")
        try:
            print("Sending data to I6 API:", growth_Decline_InSP_data)
            I6_response = requests.post(
                'http://backendapi:8085/survey/growthDeclineInSP',
                data=json.dumps(growth_Decline_InSP_data),
                headers=headers
            )
            print("I6 response status:", I6_response.status_code)
            print("I6 raw response:", I6_response.text)
            if I6_response.status_code == 200:
                I6_response_data = I6_response.json()
                I6_value = I6_response_data.get('I6', None)
            else:
                I6_value = ''
        except Exception as e:
            print("Exception in I6 fetch:", e)
            I6_value = ''
    else:
        print("Either overview or feedback is missing")
        I6_value = ''
    
    
    # Percent I6
    # Ensure both have at least two items
    overviews_last_two = QuestionOverview.objects.filter(dataseries__brandprofile_id = pk).order_by('_id')[:2]
    feedbacks_last_two = QuestionFeedback.objects.filter(dataseries__brandprofile_id = pk).order_by('_id')[:2]
    if overviews_last_two.count() == 2 and feedbacks_last_two.count() == 2:
        previous_I6_grow = None
        last_I6_grow = None


        for overview, feedback in zip(overviews_last_two, feedbacks_last_two):
            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }
            survey1 = {

                "QA01": QA01,
                "QA02": overview.QA02,
                "QA03": overview.QA03,
                "QA04": overview.QA04,
                "QA05": overview.QA05,
                "QA06": overview.QA06,
                "QA07": QA07,
                "QA08": 0
            }
            effective_Sales_System_data = {
                "survey1" : survey1,
                "survey5" : survey5
            }
            I6_response = requests.post(
                'http://backendapi:8085/survey/growthDeclineInSP',
                data=json.dumps(effective_Sales_System_data),
                headers=headers
            )
            if I6_response.status_code == 200:
                I6_response_data = I6_response.json()
                current_I6_grow = I6_response_data.get('I6', 0)


                # Shift the previous value to keep track of the last two
                if last_I6_grow is not None:
                    previous_I6_grow = last_I6_grow
                last_I6_grow = current_I6_grow

        # Calculate the growth or decline percentage
        if previous_I6_grow is not None and last_I6_grow is not None:
            if previous_I6_grow != 0:  # Prevent division by zero
                growth_or_decline_percentage = ((last_I6_grow - previous_I6_grow) / previous_I6_grow) * 100
                if growth_or_decline_percentage > 0:
                    I6_grow = f"+{growth_or_decline_percentage:.2f}"
                elif growth_or_decline_percentage < 0:
                    I6_grow = f"-{abs(growth_or_decline_percentage):.2f}"
                else:
                    I6_grow = 0
            else:
                I6_grow = 0
        else:
            I6_grow = 0 
    else:
        I6_grow = ''
    
    # End I6 ********************************************************************************************    




    #  I7 ********************************************************************************************    

    if salesProcess:
        print("i7")
        I7_response = requests.post(
            'http://backendapi:8085/survey/effectiveSalesSystem',
            data=json.dumps(survey3),
            headers=headers
        )
        if I7_response.status_code == 200:
            I7_response_data = I7_response.json()  
            I7_value = I7_response_data.get('I7', None)  
    else:
        print("not I 7")
        I7_value = ''            
        
        # Percent I7
    # Ensure both have at least two items
    salesprocess_last_two = QuestionSalesProcess.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    if  salesprocess_last_two.count() == 2:
        previous_I7_grow = None
        last_I7_grow = None


        for sales_process in salesprocess_last_two:
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }
  
            I7_response = requests.post(
                'http://backendapi:8085/survey/effectiveSalesSystem',
                data=json.dumps(survey3),
                headers=headers
            )
            if I7_response.status_code == 200:
                I7_response_data = I7_response.json()
                current_I7_grow = I7_response_data.get('I7', 0)
                

                # Shift the previous value to keep track of the last two
                if last_I7_grow is not None:
                    previous_I7_grow = last_I7_grow
                last_I7_grow = current_I7_grow
        print('last_I7_grow',last_I7_grow)
        print('previous_I7_grow',previous_I7_grow)
        # Calculate the growth or decline percentage
        if previous_I7_grow is not None and last_I7_grow is not None:
            if previous_I7_grow != 0:  # Prevent division by zero
                growth_or_decline_percentage = ((last_I7_grow - previous_I7_grow) / previous_I7_grow) * 100
                if growth_or_decline_percentage > 0:
                    I7_grow = f"+{growth_or_decline_percentage:.2f}"
                elif growth_or_decline_percentage < 0:
                    I7_grow = f"-{abs(growth_or_decline_percentage):.2f}"
                else:
                    I7_grow = ''
            else:
                I7_grow = ''
        else:
            I7_grow = ''
    else:
        I7_grow = ''

    # End I7 ********************************************************************************************    

    #  I8 ********************************************************************************************    
    sales_Inefficiency_data = {
        "survey3":survey3,
        "survey5": survey5     
        }
    I8_response = requests.post(
        'http://backendapi:8085/survey/salesInefficiency',
        data=json.dumps(sales_Inefficiency_data),
        headers=headers
    )
    if I8_response.status_code == 200:
        I8_response_data = I8_response.json()  
        I8_value = I8_response_data.get('I8', None)  
    else:
        I8_value = 45

    # End I8 ********************************************************************************************    


    #  I9 ********************************************************************************************    
    if communications.exists() and affiliateRetail :
        for communication in  communications:
            survey2 = {
                "QB01": communication.QB01,
                "QB02": communication.QB02,
                "QB03": communication.QB03,
                "QB04": communication.QB04,
                "QB05": communication.QB05,
                "QB06": communication.QB06,
                "QB07": communication.QB07,
                "QB08": communication.QB08,
                "QB09": communication.QB09,
                "QB10": communication.QB10,
                "QB11": communication.QB11,
                "QB12": communication.QB12,
                "QB13": communication.QB13,
                "QB14": communication.QB14,
                "QB15": communication.QB15,
                "QB16": communication.QB16,
                "QB17": communication.QB17,
                "QB18": communication.QB18,
                "QB19": communication.QB19,
                "QB20": communication.QB20,
                "QB21": communication.QB21,
                "QB22": communication.QB22,
                "QB23": communication.QB23,
                "QB24": communication.QB24,
                "QB25": 0,
                "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
                "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
                "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
                "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
                "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
                "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
                "QB32": 0,
                "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
                "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
                "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
                "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
                "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
                "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
                "QB39": 0,
                "QB40": affiliateRetail.QB40,
                "QB41": affiliateRetail.QB41,
                "QB42": affiliateRetail.QB42,
                "QB43": affiliateRetail.QB43,
                "QB44": affiliateRetail.QB44,
                "QB45": affiliateRetail.QB45,
                "QB46": affiliateRetail.QB46,
                "QB47": affiliateRetail.QB47
                }


            # Make POST request to FastAPI
            I9_response = requests.post(
                'http://backendapi:8085/survey/leadGenerationCost',
                data=json.dumps(survey2),
                headers=headers
            )

            if I9_response.status_code == 200:
                I9_response_data = I9_response.json()  # Convert the response to JSON
                I9_value = I9_response_data.get('I9', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I9_params.append({
                    "datasery": communication.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I9": I9_value,
                })
            else:
                # Handle errors or failed requests
                I9_params = [
                {"datasery": "summer- 2024", 
                "I9": 3000000},
                {"datasery": "spring- 2024", 
                "I9": 2000000},
                {"datasery": "winter- 2024", 
                "I9": 5000000},
                ]   
    else:
        I9_params = [
        {"datasery": "summer- 2024", 
        "I9": 3000000},
        {"datasery": "spring- 2024", 
        "I9": 2000000},
        {"datasery": "winter- 2024", 
        "I9": 5000000},
        ]



    # I10 calculation
    if communications.exists() and salesProcesses.exists():
        for communication, sales_process in zip(communications, salesProcesses):
            survey2 = {
                "QB01": communication.QB01,
                "QB02": communication.QB02,
                "QB03": communication.QB03,
                "QB04": communication.QB04,
                "QB05": communication.QB05,
                "QB06": communication.QB06,
                "QB07": communication.QB07,
                "QB08": communication.QB08,
                "QB09": communication.QB09,
                "QB10": communication.QB10,
                "QB11": communication.QB11,
                "QB12": communication.QB12,
                "QB13": communication.QB13,
                "QB14": communication.QB14,
                "QB15": communication.QB15,
                "QB16": communication.QB16,
                "QB17": communication.QB17,
                "QB18": communication.QB18,
                "QB19": communication.QB19,
                "QB20": communication.QB20,
                "QB21": communication.QB21,
                "QB22": communication.QB22,
                "QB23": communication.QB23,
                "QB24": communication.QB24,
                "QB25": 0,
                "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
                "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
                "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
                "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
                "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
                "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
                "QB32": 0,
                "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
                "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
                "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
                "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
                "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
                "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
                "QB39": 0,
                "QB40": affiliateRetail.QB40,
                "QB41": affiliateRetail.QB41,
                "QB42": affiliateRetail.QB42,
                "QB43": affiliateRetail.QB43,
                "QB44": affiliateRetail.QB44,
                "QB45": affiliateRetail.QB45,
                "QB46": affiliateRetail.QB46,
                "QB47": affiliateRetail.QB47
                }

            # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }

            # Combine survey2 and survey3 into one payload
            clue_Capital_data = {
                "survey2": survey2,
                "survey3": survey3
            }

            # Make POST request to FastAPI
            I10_response = requests.post(
                'http://backendapi:8085/survey/clueCapital',
                data=json.dumps(clue_Capital_data),
                headers=headers
            )

            if I10_response.status_code == 200:
                I10_response_data = I10_response.json()  # Convert the response to JSON
                I10_value = I10_response_data.get('I10', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I10_params.append({
                    "datasery": communication.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I10": I10_value,
                })
            else:
                # Handle errors or failed requests
                I10_params = [
                {"datasery": "summer- 2024", 
                "I10": 3000000},
                {"datasery": "spring- 2024", 
                "I10": 2000000},
                {"datasery": "winter- 2024", 
                "I10": 5000000},
                ]
    else:
        I10_params = [
        {"datasery": "summer- 2024", 
        "I10": 3000000},
        {"datasery": "spring- 2024", 
        "I10": 2000000},
        {"datasery": "winter- 2024", 
        "I10": 5000000},
        ]

    # I11 calculation
    if  salesProcesses.exists():
        for  sales_process in  salesProcesses:
         # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }

            # Combine survey2 and survey3 into one payload
  

            # Make POST request to FastAPI
            I11_response = requests.post(
                'http://backendapi:8085/survey/potentialCustomersLost',
                data=json.dumps(survey3),
                headers=headers
            )

            if I11_response.status_code == 200:
                I11_response_data = I11_response.json()  # Convert the response to JSON
                I11_value = I11_response_data.get('I11', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I11_params.append({
                    "datasery": sales_process.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I11": I11_value,
                })
            else:
                # Handle errors or failed requests
                I11_params = [
                    {"datasery": "summer- 2024", 
                    "I11": 3000000},
                    {"datasery": "spring- 2024", 
                    "I11": 2000000},
                    {"datasery": "winter- 2024", 
                    "I11": 5000000},
                    ]
    else:
        I11_params = [
        {"datasery": "summer- 2024", 
        "I11": 3000000},
        {"datasery": "spring- 2024", 
        "I11": 2000000},
        {"datasery": "winter- 2024", 
        "I11": 5000000},
        ]


    # I12 ********************************************************************************
    if communications.exists() and salesProcesses.exists() and affiliateRetail:
        for communication, sales_process in zip(communications, salesProcesses):
            survey2 = {
                "QB01": communication.QB01,
                "QB02": communication.QB02,
                "QB03": communication.QB03,
                "QB04": communication.QB04,
                "QB05": communication.QB05,
                "QB06": communication.QB06,
                "QB07": communication.QB07,
                "QB08": communication.QB08,
                "QB09": communication.QB09,
                "QB10": communication.QB10,
                "QB11": communication.QB11,
                "QB12": communication.QB12,
                "QB13": communication.QB13,
                "QB14": communication.QB14,
                "QB15": communication.QB15,
                "QB16": communication.QB16,
                "QB17": communication.QB17,
                "QB18": communication.QB18,
                "QB19": communication.QB19,
                "QB20": communication.QB20,
                "QB21": communication.QB21,
                "QB22": communication.QB22,
                "QB23": communication.QB23,
                "QB24": communication.QB24,
                "QB25": 0,
                "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
                "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
                "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
                "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
                "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
                "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
                "QB32": 0,
                "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
                "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
                "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
                "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
                "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
                "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
                "QB39": 0,
                "QB40": affiliateRetail.QB40,
                "QB41": affiliateRetail.QB41,
                "QB42": affiliateRetail.QB42,
                "QB43": affiliateRetail.QB43,
                "QB44": affiliateRetail.QB44,
                "QB45": affiliateRetail.QB45,
                "QB46": affiliateRetail.QB46,
                "QB47": affiliateRetail.QB47
                }

            # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }

            
            
            clue_Capital_data = {
                "survey2": survey2,
                "survey3": survey3
            }

            I12_response = requests.post(
                'http://backendapi:8085/survey/costLostCustomers',
                data=json.dumps(clue_Capital_data),
                headers=headers
            )

            if I12_response.status_code == 200:
                I12_response_data = I12_response.json()  # Convert the response to JSON
                I12_value = I12_response_data.get('I12', None)  # Get 'I4' from the response
                I12_params.append({
                    "datasery": communication.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I12": I12_value,
                })
            else:
                I12_params = ''
    else:
        I12_params = ''
    # End I12  ********************************************************************************    


  # I13-I20 calculation

        # I13
    I13_response = requests.post(
        'http://backendapi:8085/survey/advertisingPromotionIndex',
        data=json.dumps(survey2),
        headers=headers
    )

    if I13_response.status_code == 200:
        I13_response_data = I13_response.json()  # Convert the response to JSON
        I13_value = I13_response_data.get('I13', None)  # Get 'I4' from the response
    else:
        # Handle errors or failed requests
        I13_value = 10


    # I14
    I14_response = requests.post(
        'http://backendapi:8085/survey/storePromotionIndex',
        data=json.dumps(survey2),
        headers=headers
    )

    if I14_response.status_code == 200:
        I14_response_data = I14_response.json()  # Convert the response to JSON
        I14_value = I14_response_data.get('I14', None)  # Get 'I4' from the response
    else:
        # Handle errors or failed requests
        I14_value = 20
        
    # I15
    I15_response = requests.post(
        'http://backendapi:8085/survey/eventPromotionIndex',
        data=json.dumps(survey2),
        headers=headers
    )

    if I15_response.status_code == 200:
        I15_response_data = I15_response.json()  # Convert the response to JSON
        I15_value = I15_response_data.get('I15', None)  # Get 'I4' from the response
    else:
        I15_value = 30

    # I16
    I16_response = requests.post(
        'http://backendapi:8085/survey/virtualPromotionIndex',
        data=json.dumps(survey2),
        headers=headers
    )
    if I16_response.status_code == 200:
        I16_response_data = I16_response.json()  # Convert the response to JSON
        I16_value = I16_response_data.get('I16', None)  # Get 'I4' from the response   
    else:
        I16_value = 40

    # I17
    I17_response = requests.post(
        'http://backendapi:8085/survey/personnelPromotionIndex',
        data=json.dumps(survey2),
        headers=headers
    )
    if I17_response.status_code == 200:
        I17_response_data = I17_response.json()  # Convert the response to JSON
        I17_value = I17_response_data.get('I17', None)  # Get 'I4' from the response
    else:
        I17_value = 20
    # I18
    
    I18_response = requests.post(
        'http://backendapi:8085/survey/storeExtroversionList',
        data=json.dumps(survey2),
        headers=headers
    )
    if I18_response.status_code == 200:
        I18_response_data = I18_response.json()  # Convert the response to JSON
        I18_value = I18_response_data.get('I18', None)  # Get 'I4' from the response         
    else:
        # Handle errors or failed requests
        I18_value = 25
        
    # I19
    I19_response = requests.post(
        'http://backendapi:8085/survey/extraversionIndexResearcher',
        data=json.dumps(survey2),
        headers=headers
    )
    if I19_response.status_code == 200:
        I19_response_data = I19_response.json() 
        I19_value = I19_response_data.get('I19', None)  
    else:
        I19_value = 60
    
    # I20
    if communication :
        I20_response = requests.post(
            'http://backendapi:8085/survey/consumptionIndexPromote',
            data=json.dumps(survey2),
            headers=headers
        )
        if I20_response.status_code == 200:
            I20_response_data = I20_response.json()  
            I20_value = I20_response_data.get('I20', None) 
        else:
            I20_value = '30'
    else : 
        I20_value = '20'        

    # I24
    I24_response = requests.post(
        'http://backendapi:8085/survey/ratioResearchAnalysis',
        data=json.dumps(survey2),
        headers=headers
    )
    if I24_response.status_code == 200:
        I24_response_data = I24_response.json()  
        I24_value = I24_response_data.get('I24', None) 
    else:
        I24_value = 30        

    # End I13-I20 ***************************************************************************************


    #  I21 ********************************************************************************************    
    productivity_Index_Sales_Resources = {
        "survey1":survey1,
        "survey2": survey2     
        }
    I21_response = requests.post(
        'http://backendapi:8085/survey/productivityIndexSalesResources',
        data=json.dumps(productivity_Index_Sales_Resources),
        headers=headers
    )
    if I21_response.status_code == 200:
        I21_response_data = I21_response.json()  
        I21_value = I21_response_data.get('I21', None)  
    else:
        I21_value = 45

    # End I21 ********************************************************************************************    


    #  I22,I23 ********************************************************************************************    
    I22_value = 0
    advertising_Cost_Percentage = {
        "survey1":survey1,
        "survey2": survey2     
        }
    I22_response = requests.post(
        'http://backendapi:8085/survey/advertisingCostPercentage',
        data=json.dumps(advertising_Cost_Percentage),
        headers=headers
    )
    if I22_response.status_code == 200:
        I22_response_data = I22_response.json()  
        I22_value = I22_response_data.get('I22', None)  
    else:
        I22_value = 60

    I23_value = 0
    I23_response = requests.post(
        'http://backendapi:8085/survey/researchPercentage',
        data=json.dumps(advertising_Cost_Percentage),
        headers=headers
    )
    if I23_response.status_code == 200:
        I23_response_data = I23_response.json()  
        I23_value = I23_response_data.get('I23', None)  
    else:
        I23_value = 70

    # End I22,I23 ********************************************************************************************    





    #  I28 ********************************************************************************************    
    
    if overviews.exists() and salesProcesses.exists():
        for overview, sales_process in zip(overviews, salesProcesses):
            survey1 = {
                "QA01": QA01,
                "QA02": overview.QA02,
                "QA03": overview.QA03,
                "QA04": overview.QA04,
                "QA05": overview.QA05,
                "QA06": overview.QA06,
                "QA07": QA07,
                "QA08": 0
            }
            # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }

            # Combine survey2 and survey3 into one payload
            clue_Capital_data = {
                "survey1": survey1,
                "survey3": survey3
            }

            # Make POST request to FastAPI
            I28_response = requests.post(
                'http://backendapi:8085/survey/averageSales',
                data=json.dumps(clue_Capital_data),
                headers=headers
            )

            if I28_response.status_code == 200:
                I28_response_data = I28_response.json()  # Convert the response to JSON
                I28_value = I28_response_data.get('I28', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I28_params.append({
                    "datasery": sales_process.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I28": I28_value,
                })
            else:
                # Handle errors or failed requests
                print(f"Error in FastAPI request: {I28_response.status_code}")
    else:
        I28_params = [
        {"datasery": "summer- 2024", 
        "I28": 3000000},
        {"datasery": "spring- 2024", 
        "I28": 2000000},
        {"datasery": "winter- 2024", 
        "I28": 5000000},
        ]
    
    
      # End I28 ********************************************************************************************    
  
    
    
    #  I29 ********************************************************************************************    

    probability_Selling_Potential = {
        "survey3":survey3,
        "survey5": survey5     
        }
    I29_response = requests.post(
        'http://backendapi:8085/survey/probabilitySelling2Potential',
        data=json.dumps(probability_Selling_Potential),
        headers=headers
    )
    if I29_response.status_code == 200:
        I29_response_data = I29_response.json()  
        I29_value = I29_response_data.get('I29', None)  
    else:
        I29_value = 80    
    
    # End I29 ********************************************************************************************    


    # I32 ********************************************************************************************    
    if overviews.exists() :
        for overview in overviews:
            survey1 = {
                "QA01": QA01,
                "QA02": overview.QA02,
                "QA03": overview.QA03,
                "QA04": overview.QA04,
                "QA05": overview.QA05,
                "QA06": overview.QA06,
                "QA07": QA07,
                "QA08": 0
            }

            # Make POST request to FastAPI
            I32_response = requests.post(
                'http://backendapi:8085/survey/salesAmountPeriod',
                data=json.dumps(survey1),
                headers=headers
            )

            if I32_response.status_code == 200:
                I28_response_data = I32_response.json()  # Convert the response to JSON
                I32_value = I28_response_data.get('I32', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I32_params.append({
                    "datasery": overview.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I32": I32_value,
                })
            else:
                I32_params = [
                {"datasery": "summer- 2024", 
                "I32": 3000000},
                {"datasery": "spring- 2024", 
                "I32": 2000000},
                {"datasery": "winter- 2024", 
                "I32": 5000000},
                ]
    else:
        I32_params = [
        {"datasery": "summer- 2024", 
        "I32": 3000000},
        {"datasery": "spring- 2024", 
        "I32": 2000000},
        {"datasery": "winter- 2024", 
        "I32": 5000000},
        ]
    

    # End I32 ********************************************************************************************    





    # I33 ******************************************************************************************************
    if overviews.exists():
        for overview in overviews:
          I33_params.append({
                    "datasery": overview.dataseries.name,  # Assuming there's a name field
                    "Expected customers": overview.QA03,
                    "Real customers": overview.QA05
                })
    else:
        I33_params = ''


    # I35 *********************************************************************************************************

    if feedback:
        I35_response = requests.post(
            'http://backendapi:8085/survey/repurchaseRate',
            data=json.dumps(survey5),
            headers=headers
        )
        if I35_response.status_code == 200:
            I35_response_data = I35_response.json()  
            I35_value = I35_response_data.get('I35', None)  
        else:
            I35_value = ''
    else:
        I35_value = ''
                

    
    
    # Ensure both have at least two items
    feedbacks_last_two = QuestionFeedback.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    if feedbacks_last_two.count() == 2:
        previous_I35_grow = None
        last_I35_grow = None


        for  feedback in feedbacks_last_two:
            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }

            I35_response = requests.post(
                'http://backendapi:8085/survey/repurchaseRate',
                data=json.dumps(survey5),
                headers=headers
            )
            if I35_response.status_code == 200:
                I35_response_data = I35_response.json()
                current_I35_grow = I35_response_data.get('I35', 0)
                

                # Shift the previous value to keep track of the last two
                if last_I35_grow is not None:
                    previous_I35_grow = last_I35_grow
                last_I35_grow = current_I35_grow

        # Calculate the growth or decline percentage
        if previous_I35_grow is not None and last_I35_grow is not None:
            if previous_I35_grow != 0:  # Prevent division by zero
                growth_or_decline_percentage = ((last_I35_grow - previous_I35_grow) / previous_I35_grow) * 100
                if growth_or_decline_percentage > 0:
                    I35_grow = f"+{growth_or_decline_percentage:.2f}"
                elif growth_or_decline_percentage < 0:
                    I35_grow = f"-{abs(growth_or_decline_percentage):.2f}"
                else:
                    I35_grow = 0
            else:
                I35_grow = 0
        else:
            I35_grow = 0
    else:
        I35_grow = 0
    
    # End I35 ********************************************************************************************    

   
  
   
    # I38 repeatPurchaseRate
    I38_response = requests.post(
        'http://backendapi:8085/survey/repeatPurchaseRate',
        data=json.dumps(sales_Inefficiency_data),
        headers=headers
    )
    I38_value = 0
    if I38_response.status_code == 200:
        I38_response_data = I38_response.json()  
        I38_value = I38_response_data.get('I38', None)  

   # I22,I23
    I22_value = 0
    advertising_Cost_Percentage = {
        "survey1":survey1,
        "survey2": survey2     
        }
    I22_response = requests.post(
        'http://backendapi:8085/survey/advertisingCostPercentage',
        data=json.dumps(advertising_Cost_Percentage),
        headers=headers
    )
    if I22_response.status_code == 200:
        I22_response_data = I22_response.json()  
        I22_value = I22_response_data.get('I22', None)  

    I23_value = 0
    I23_response = requests.post(
        'http://backendapi:8085/survey/researchPercentage',
        data=json.dumps(advertising_Cost_Percentage),
        headers=headers
    )
    if I23_response.status_code == 200:
        I23_response_data = I23_response.json()  
        I23_value = I23_response_data.get('I23', None)  






 # I30

    fertilityIndex_data = {
        "survey1": survey1,
        "survey3":survey3,
        "survey5": survey5
        }
    if overview and salesProcess and feedback:
        I30_response = requests.post(
            'http://backendapi:8085/survey/fertilityIndex',
            data=json.dumps(fertilityIndex_data),
            headers=headers
        )
        if I30_response.status_code == 200:
            I30_response_data = I30_response.json()  
            I30_value = I30_response_data.get('I30', None)  

    else:
        I30_value = ''

    
    
    # I34 calculation
    if feedbacks.exists() and salesProcesses.exists():
        for feedback, sales_process in zip(feedbacks, salesProcesses):

            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }
            # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }
            # Combine survey2 and survey3 into one payload
            clue_Capital_data = {
                "survey3": survey3,
                "survey5": survey5
            }
            # Make POST request to FastAPI
            I34_response = requests.post(
                'http://backendapi:8085/survey/numberCustomersLost',
                data=json.dumps(clue_Capital_data),
                headers=headers
            )

            if I34_response.status_code == 200:
                I34_response_data = I34_response.json()  # Convert the response to JSON
                I34_value = I34_response_data.get('I34', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I34_params.append({
                    "datasery": feedback.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I34": I34_value,
                })
            else:
                I34_params = [
                    {"datasery": "summer- 2024", 
                    "I34": 3000000},
                    {"datasery": "spring- 2024", 
                    "I34": 2000000},
                    {"datasery": "winter- 2024", 
                    "I34": 5000000},
                ] 
    else:
        I34_params = ''
                   
    # I31 calculation
    if feedbacks.exists() and salesProcesses.exists():
        for feedback, sales_process in zip(feedbacks, salesProcesses):
            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }
            # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }
            # Combine survey2 and survey3 into one payload
            clue_Capital_data = {
                "survey3": survey3,
                "survey5": survey5
            }
            # Make POST request to FastAPI
            I31_response = requests.post(
                'http://backendapi:8085/survey/salesGrowth',
                data=json.dumps(clue_Capital_data),
                headers=headers
            )

            if I31_response.status_code == 200:
                I31_response_data = I31_response.json()  # Convert the response to JSON
                I31_value = I31_response_data.get('I31', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I31_params.append({
                    "datasery": feedback.dataseries.name,  # Assuming dataseries has a 'name' field
                    "sales Growth": I31_value,
                })
            else:
                I31_params = [
                    {"datasery": "summer- 2024", 
                    "sales Growth": 3000000},
                    {"datasery": "spring- 2024", 
                    "sales Growth": 2000000},
                    {"datasery": "winter- 2024", 
                    "sales Growth": 5000000},
                ] 
    else:
                I31_params = [
                    {"datasery": "summer- 2024", 
                    "sales Growth": 3000000},
                    {"datasery": "spring- 2024", 
                    "sales Growth": 2000000},
                    {"datasery": "winter- 2024", 
                    "sales Growth": 5000000},
                ]         
        

   # I36 calculation
    if feedbacks.exists() and salesProcesses.exists():
        for feedback, sales_process in zip(feedbacks, salesProcesses):
            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }
            # Prepare survey3 (from sales process) data
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }

            # Combine survey2 and survey3 into one payload
            clue_Capital_data = {
                "survey3": survey3,
                "survey5": survey5
            }

            # Make POST request to FastAPI
            I36_response = requests.post(
                'http://backendapi:8085/survey/conversionRate',
                data=json.dumps(clue_Capital_data),
                headers=headers
            )

            if I36_response.status_code == 200:
                I36_response_data = I36_response.json()  # Convert the response to JSON
                I36_value = I36_response_data.get('I36', None)  # Get 'I4' from the response

                # Append the result to I4_params
                I36_params.append({
                    "datasery": feedback.dataseries.name,  # Assuming dataseries has a 'name' field
                    "I36": I36_value,
                })
            else:
                I36_params = ''
    else:
        I36_params = ''

 
    # I26
    if communications.exists() and feedbacks.exists() and survey1 and affiliateRetail:
        for communication, feedback in zip(communications, feedbacks):
            # Convert communication instance to dictionary
            # Use the communication_data as survey2
            lead_sales_cycle_data = {
            "survey1": survey1,
            "survey2": {
                "QB01": communication.QB01,
                "QB02": communication.QB02,
                "QB03": communication.QB03,
                "QB04": communication.QB04,
                "QB05": communication.QB05,
                "QB06": communication.QB06,
                "QB07": communication.QB07,
                "QB08": communication.QB08,
                "QB09": communication.QB09,
                "QB10": communication.QB10,
                "QB11": communication.QB11,
                "QB12": communication.QB12,
                "QB13": communication.QB13,
                "QB14": communication.QB14,
                "QB15": communication.QB15,
                "QB16": communication.QB16,
                "QB17": communication.QB17,
                "QB18": communication.QB18,
                "QB19": communication.QB19,
                "QB20": communication.QB20,
                "QB21": communication.QB21,
                "QB22": communication.QB22,
                "QB23": communication.QB23,
                "QB24": communication.QB24,
                "QB25": 0,
                "QB26": affiliateRetail.QB26_1 + affiliateRetail.QB26_2,
                "QB27": affiliateRetail.QB27_1 + affiliateRetail.QB27_2,
                "QB28": affiliateRetail.QB28_1 + affiliateRetail.QB28_2,
                "QB29": affiliateRetail.QB29_1 + affiliateRetail.QB29_2,
                "QB30": affiliateRetail.QB30_1 + affiliateRetail.QB30_2,
                "QB31": affiliateRetail.QB31_1 + affiliateRetail.QB31_2,
                "QB32": 0,
                "QB33": affiliateRetail.QB33_1 + affiliateRetail.QB33_2,
                "QB34": affiliateRetail.QB34_1 + affiliateRetail.QB34_2,
                "QB35": affiliateRetail.QB35_1 + affiliateRetail.QB35_2,
                "QB36": affiliateRetail.QB36_1 + affiliateRetail.QB36_2,
                "QB37": affiliateRetail.QB37_1 + affiliateRetail.QB37_2,
                "QB38": affiliateRetail.QB38_1 + affiliateRetail.QB38_2,
                "QB39": 0,
                "QB40": affiliateRetail.QB40,
                "QB41": affiliateRetail.QB41,
                "QB42": affiliateRetail.QB42,
                "QB43": affiliateRetail.QB43,
                "QB44": affiliateRetail.QB44,
                "QB45": affiliateRetail.QB45,
                "QB46": affiliateRetail.QB46,
                "QB47": affiliateRetail.QB47
                },
            "survey5" : {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }
            }
            I26_response = requests.post(
                'http://backendapi:8085/survey/costCustomerAcquisition',
                data=json.dumps(lead_sales_cycle_data),
                headers=headers
            )
            if I26_response.status_code == 200:
                I26_response_data = I26_response.json()  # Convert the response body to JSON
                I26_value = I26_response_data.get('I26', None)  # Get 'I2' from the response if it exists

                # Append the result to I2_params
                I26_params.append({
                    "datasery": communication.dataseries.name,  # Assuming there's a name field
                    "I26": I26_value,
                })
    else:
        I26_params = [
            {"datasery": "summer- 2024", 
            "I26": 3000000},
            {"datasery": "spring- 2024", 
            "I26": 2000000},
            {"datasery": "winter- 2024", 
            "I26": 5000000},
        ]

  

    # I39 *********************************************************************************************************

    if salesProcess and feedback :
        customerCancellationRate_data = {
        "survey1": survey1,
        "survey3": survey3,
        "survey5": survey5
        }
        I39_response = requests.post(
            'http://backendapi:8085/survey/customerCancellationRate',
            data=json.dumps(customerCancellationRate_data),
            headers=headers
        )
        if I39_response.status_code == 200:
            I39_response_data = I39_response.json()  
            I39_value = I39_response_data.get('I39', None)  
        else:
            I39_value = ''

    
    
    # Percent I39
    # Ensure both have at least two items
    feedbacks_last_two = QuestionFeedback.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    selseprocess_last_two = QuestionSalesProcess.objects.filter(dataseries__brandprofile_id=pk).order_by('_id')[:2]
    if selseprocess_last_two.count() == 2 and feedbacks_last_two.count() == 2:
        previous_I39_grow = None
        last_I39_grow = None


        for sales_process, feedback in zip(selseprocess_last_two, feedbacks_last_two):
            survey5 = {
                "QE01": feedback.QE01,
                "QE02": feedback.QE02,
                "QE03": feedback.QE03,
                "QE04": feedback.QE04,
                "QE05": feedback.QE05,
                "QE06": feedback.QE06,
                "QE07": feedback.QE07,
                "QE08": feedback.QE08,
                "QE09": feedback.QE09,
                "QE10": feedback.QE10,
                "QE11": feedback.QE11,
                "QE12": feedback.QE12,
                "QE13": feedback.QE13,
                "QE14": feedback.QE14,

                }
            survey3 = {
                "QC01": sales_process.QC01,
                "QC02": sales_process.QC02,
                "QC03": sales_process.QC03,
                "QC04": sales_process.QC04,
                "QC05": sales_process.QC05,
                "QC06": 0,
                "QC07": 0,
                "QC08": 0,
                "QC09": 0,
                "QC10": 0,
                "QC11": 0,
                "QC12": 0,
                "QC13": 0,
            }
            effective_Sales_System_data = {
                "survey3" : survey3,
                "survey5" : survey5
            }
            I39_response = requests.post(
                'http://backendapi:8085/survey/customerCancellationRate',
                data=json.dumps(effective_Sales_System_data),
                headers=headers
            )
            if I39_response.status_code == 200:
                I39_response_data = I39_response.json()
                current_I39_grow = I39_response_data.get('I39', 0)
                

                # Shift the previous value to keep track of the last two
                if last_I39_grow is not None:
                    previous_I39_grow = last_I39_grow
                last_I39_grow = current_I39_grow

        # Calculate the growth or decline percentage
        if previous_I39_grow is not None and last_I39_grow is not None:
            if previous_I39_grow != 0:  # Prevent division by zero
                growth_or_decline_percentage = ((last_I39_grow - previous_I39_grow) / previous_I39_grow) * 100
                if growth_or_decline_percentage > 0:
                    I39_grow = f"+{growth_or_decline_percentage:.2f}"
                elif growth_or_decline_percentage < 0:
                    I39_grow = f"-{abs(growth_or_decline_percentage):.2f}"
                else:
                    I39_grow = 0
            else:
                I39_grow = 0
        else:
            I39_grow = 0
    else:
        I39_grow = 0
    
    # End I39 ********************************************************************************************    

    
 
    
    params = {
        "I1": I1_value,
        "I3": I3_value,
        "I6": I6_value,
        "I7": I7_value,
        "I8": I8_value,
        "I27": I27_value,
        "I30": I30_value,
        "I6_grow" : I6_grow,
        "I27_grow" : I27_grow,
        "I7_grow" : I7_grow,
        "I38": I38_value,
        "I22": I22_value,
        "I23": I23_value,
        "I21": I21_value,
        "I29": I29_value,
        "I35": I35_value,
        "I35_grow": I35_grow,
        "I39_grow": I39_grow,
        "I39": '12',
        "I40_grow": I40_grow,
        "I40": I40_value


        
    }

     
    I13_I20_params = {
        "I13": I13_value,
        "I14": I14_value,
        "I15": I15_value,
        "I16": I16_value,
        "I17": I17_value,
        "I18": I18_value,
        "I19": I19_value,
        "I20": I20_value,
        "I24": I24_value
    }
    if communication:
        survey2 = {
        "QB01": communication.QB01,
        "QB02": communication.QB02,
        "QB03": communication.QB03,
        "QB04": communication.QB04,
        "QB05": communication.QB05,
        "QB06": communication.QB06,
        "QB07": communication.QB07,
        "QB08": communication.QB08,
        "QB09": communication.QB09,
        "QB10": communication.QB10,
        "QB11": communication.QB11,
        "QB12": communication.QB12,
        "QB13": communication.QB13,
        "QB14": communication.QB14,
        "QB15": communication.QB15,
        "QB16": communication.QB16,
        "QB17": communication.QB17,
        "QB18": communication.QB18,

        }
    else:
        survey2 = {
        "QB01": 0 ,
        "QB02": 0,
        "QB03": 0,
        "QB04": 0,
        "QB05": 0,
        "QB06": 0,
        "QB07": 0,
        "QB08": 0,
        "QB09": 0,
        "QB10": 0,
        "QB11": 0,
        "QB12": 0,
        "QB13": 0,
        "QB14": 0,
        "QB15": 0,
        "QB16": 0,
        "QB17": 0,



        }
    # Return JSON response
    return JsonResponse({
        'status': 'success',
        "params": params,
        "I34_params": I34_params,
        "I36_params": I36_params,
        "I33_params": I33_params,
        "I26_params": I26_params,
        "I2_params": I2_params,
        "I4_params": I4_params,
        "I5_params": I5_params,
        "I9_params": I9_params,
        "I10_params":I10_params,
        "I11_params":I11_params,
        "I12_params":I12_params,
        "I13_I20_params": I13_I20_params,
        "I31_params" : I31_params,
        "I32_params" : I32_params,
        "I37_params" : I37_params,
        "communication" : survey2,
        "salesProcess" : survey3,
        "I28_params": I28_params

   
   
    })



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

