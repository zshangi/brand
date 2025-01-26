from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import BrandProfile,Company,InitialSettingBrand,DataSeries,QuestionOverview,QuestionCommiunications,Report,ReportSection
from base.serializers import BrandProfileSerializer,DataSeriesSerializer,ReportSerializer,ReportSectionSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required




@csrf_exempt
def save_report(request):
    if request.method == 'POST':
       
        data = json.loads(request.body)
        datasery = data.get('datasery')
        name = data.get('name')
        file = data.get('file')

        
        report_add = Report.objects.create(name=name,file=file, dataseries_id = datasery)
        datasery_update = DataSeries.objects.get(_id=datasery)
        datasery_update.reportSubmit = True
        datasery_update.save()
        data_series = DataSeries.objects.filter(_id = datasery)
        serialized_data_series = [DataSeriesSerializer(brand).data for brand in data_series]

        return JsonResponse({'status': 'success', 'dataseries_id': datasery, 'dataseries': serialized_data_series}, status=201)

        
    return JsonResponse({'error': 'Invalid request'}, status=400)

@api_view(http_method_names=['GET'])
def getReportByBrand(request,pk):
    report = Report.objects.filter(dataseries__brandprofile_id=pk)
    serializer = ReportSerializer(report, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getReportSectionByReport(request,pk):
    report = ReportSection.objects.filter(report_id=pk)
    serializer = ReportSectionSerializer(report, many=True)
    return Response(serializer.data)