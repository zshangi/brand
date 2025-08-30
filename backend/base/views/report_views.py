from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import DataSeries,Report,Questionnaire_Answer,QuestionnaireItems,DataSerie_Questionnaire
from base.serializers import ReportSerializer,QuestionnaireAnswerSerializer,QuestionnaireAnswerExportSerializer,QuestionnaireItemExportSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required
from ..utils.formulas import compute_all_indicators, get_answers_for_dataseries
from base.models import InitialSettingBrand  # import inside function if necessary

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
def getRequestedReport(request):
    report = Report.objects.all()
    serializer = ReportSerializer(report, many=True)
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


@api_view(['GET'])
def dashboard_data_for_report(request, report_id):
    try:
        # Get the report and prefetch dataseries + brandprofile
        report = Report.objects.prefetch_related('dataseries__brandprofile').get(_id=report_id)

        # Get brandprofile from first dataseries
        first_ds = report.dataseries.first()
        if not first_ds or not first_ds.brandprofile:
            return Response({'error': 'No dataseries or brandProfile found'}, status=400)

        brand_profile = first_ds.brandprofile

        # Fetch shared QA.01 and QA.07 from InitialSettingBrand
        from base.models import InitialSettingBrand
        settings = InitialSettingBrand.objects.filter(brandprofile=brand_profile).first()
        qa01_value = float(settings.QA01) if settings and settings.QA01 else 0
        qa07_value = float(settings.QA07) if settings and settings.QA07 else 0

        # Prepare dataseries results
        result = []
        for ds in report.dataseries.all().order_by('-createdAt'):
            answers = get_answers_for_dataseries(ds)

            # Inject QA.01 and QA.07
            answers['QA.01'] = qa01_value
            answers['QA.07'] = qa07_value

            indicators = compute_all_indicators(answers)

            result.append({
                'id': ds._id,
                'name': ds.name,
                'createdAt': ds.createdAt.isoformat(),  # Ensure JSON serializable
                'percentComplete': ds.percentComplete,
                'indicators': indicators
            })

        # ✅ Serialize brandProfile to dict (only fields you want or all)
        brand_data = {
            '_id': brand_profile._id,
            'name': brand_profile.name,
            'company': brand_profile.company.name if brand_profile.company else None,
            'offering_type': brand_profile.offering_type,
            'business_type': brand_profile.business_type,
            'business_operation_type': brand_profile.business_operation_type,
            'industry': brand_profile.industry,
            'years_in_operation': brand_profile.years_in_operation,
            'years_in_business_unit': brand_profile.years_in_business_unit,
            'employee_count': brand_profile.employee_count,
            'currency': brand_profile.currency,
            'logo_image': brand_profile.logo_image,
            'resume': brand_profile.resume,
            'organization_post_box': brand_profile.organization_post_box,
            'work_phone': brand_profile.work_phone,
            'postal_address': brand_profile.postal_address,
            'website': brand_profile.website,
            'facebook': brand_profile.facebook,
            'instagram': brand_profile.instagram,
            'youtube': brand_profile.youtube,
            'linkedin': brand_profile.linkedin,
            'business_market_description': brand_profile.business_market_description,
            'serious_competitors_count': brand_profile.serious_competitors_count,
            'serious_competitors_num': brand_profile.serious_competitors_num,
            'percentComplete': brand_profile.percentComplete,
            'is_submitted': brand_profile.is_submitted,
            'activeBrand': brand_profile.activeBrand,
            'has_dataseries': brand_profile.has_dataseries,
            'createdAt': brand_profile.createdAt.isoformat() if brand_profile.createdAt else None,
        }

        # ✅ Return brandProfile inside report
        return Response({
            'report': {
                'id': report._id,
                'name': report.name,
                'createdAt': report.createdAt.isoformat(),
                'brandProfile': brand_data  # 👈 brandProfile added here
            },
            'dataseries': result
        })

    except Report.DoesNotExist:
        return Response({'error': 'Report not found'}, status=404)
    except Exception as e:
        return Response({'error': str(e)}, status=500)
    
# views.py
@api_view(['GET'])
def get_answers_by_report(request, report_id):
    try:
        report = get_object_or_404(Report, _id=report_id)
        dataseries_ids = report.dataseries.values_list('_id', flat=True)

        if not dataseries_ids:
            return Response([], status=200)

        answers = Questionnaire_Answer.objects.filter(
            dataseries_id__in=dataseries_ids
        ).select_related('questionnaireItems', 'dataseries')

        serializer = QuestionnaireAnswerExportSerializer(answers, many=True)
        return Response(serializer.data)

    except Exception as e:
        return Response({'error': str(e)}, status=500)
@api_view(['GET'])
def get_questions_by_report(request, report_id):
    try:
        # Use _id=report_id since you're using custom _id
        report = get_object_or_404(Report, _id=report_id)

        # Get any DataSeries from this report
        dataseries = report.dataseries.first()
        if not dataseries:
            return Response([], status=200)

        # Get the associated questionnaire(s) via DataSerie_Questionnaire
        ds_q = DataSerie_Questionnaire.objects.filter(dataseries=dataseries).first()
        if not ds_q or not ds_q.questionnaire:
            return Response([], status=200)

        questionnaire = ds_q.questionnaire

        # Now get all items for this questionnaire
        questions = QuestionnaireItems.objects.filter(
            questionnaire=questionnaire
        ).order_by('QuestionID')

        serializer = QuestionnaireItemExportSerializer(questions, many=True)
        return Response(serializer.data)

    except Exception as e:
        return Response({'error': str(e)}, status=500)  