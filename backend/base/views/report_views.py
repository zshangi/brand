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
        try:
            data = json.loads(request.body)
            dataseries_ids = data.get('dataseries', [])  # expects a list
            name = data.get('name')
            file = data.get('file')

            report = Report.objects.create(name=name, file=file)

            for ds_id in dataseries_ids:
                try:
                    ds = DataSeries.objects.get(_id=ds_id)
                    ds.reportSubmit = True
                    ds.save()
                    report.dataseries.add(ds)
                except DataSeries.DoesNotExist:
                    continue  # Skip any invalid ids

            report.save()


            return JsonResponse({
                'status': 'success',
                'dataseries_ids': dataseries_ids,
            }, status=201)

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Invalid request'}, status=400)


@api_view(http_method_names=['GET'])
def getReportByBrand(request,pk):

    reports = Report.objects.filter(dataseries__brandprofile_id=pk).distinct()
    serializer = ReportSerializer(reports, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getReportSectionByReport(request,pk):
    report = ReportSection.objects.filter(report_id=pk)
    serializer = ReportSectionSerializer(report, many=True)
    return Response(serializer.data)