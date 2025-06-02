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

from django.db.models import Count, Q


@csrf_exempt
def save_report(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            dataseries_ids = set(data.get('dataseries', []))
            name = data.get('name')
            file = data.get('file')

            # بررسی تکراری بودن
            existing_reports = Report.objects.all()
            for report in existing_reports:
                report_ids = set(report.dataseries.values_list('_id', flat=True))
                if report_ids == dataseries_ids:
                    return JsonResponse({
                        'duplicate': True,
                        'message': 'این گزارش قبلاً ثبت شده.'
                    }, status=200)

            # اگر تکراری نبود → ادامه ایجاد گزارش
            report = Report.objects.create(name=name, file=file)

            for ds_id in dataseries_ids:
                try:
                    ds = DataSeries.objects.get(_id=ds_id)
                    ds.reportSubmit = True
                    ds.save()
                    report.dataseries.add(ds)
                except DataSeries.DoesNotExist:
                    continue

            report.save()

            return JsonResponse({
                'status': 'success',
                'duplicate': False,
                'dataseries_ids': list(dataseries_ids),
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


@csrf_exempt
def check_duplicate_report(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            ids = set(data.get('dataseries', []))  # کاربر انتخاب کرده

            # برو تمام گزارش‌ها رو بررسی کن
            for report in Report.objects.all():
                report_ids = set(report.dataseries.values_list('_id', flat=True))
                if ids == report_ids:  # فقط زمانی تکراری حساب بشه که دقیقاً همین‌ها قبلاً انتخاب شده باشن
                    return JsonResponse({'alreadySubmitted': True}, status=200)

            return JsonResponse({'alreadySubmitted': False}, status=200)

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Invalid request'}, status=400)