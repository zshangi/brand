from django.contrib import admin
from .models import *
from django.core.files.storage import default_storage
from django import forms
from django.conf import settings
import base64

admin.site.register(RequestDemo)
admin.site.register(Company)
admin.site.register(InitialSettingBrand)
admin.site.register(UserProfile)
class BrandProfileAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'business_type', 'industry', 'createdAt','is_submitted')
    search_fields = ('name', 'business_type', 'industry')
    list_filter = ('company', 'business_type', 'industry')

    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'company', 'offering_type', 'business_type', 'business_operation_type', 'industry')
        }),
        ('Business Details', {
            'fields': ('years_in_operation', 'years_in_business_unit', 'employee_count', 'serious_competitors_count', 'percentComplete','activeBrand','has_dataseries')
        }),
        ('Contact Information', {
            'fields': ('organization_post_box', 'work_phone', 'postal_address', 'website')
        }),
        ('Social Media', {
            'fields': ('facebook', 'instagram', 'youtube', 'linkedin')
        }),
        ('Additional Information', {
            'fields': ('business_market_description', 'logo_image','resume','currency')
        }),
        ('Metadata', {
            'fields': ('createdAt',),
            'classes': ('collapse',),
        }),
    )

    readonly_fields = ('createdAt',)
    
    class Media:
        css = {
            'all': ('css/custom_admin.css',)
        }
        js = ('js/custom_admin.js',)

admin.site.register(BrandProfile, BrandProfileAdmin)
admin.site.register(DataSeries)
admin.site.register(QuestionOverview)
admin.site.register(QuestionCommiunications)
admin.site.register(QuestionSalesProcess)
admin.site.register(QuestionSystemCapacity)
admin.site.register(QuestionFeedback)
admin.site.register(QuestionAffiliateRetails)

admin.site.register(Report)
admin.site.register(ReportSection)

admin.site.register(Inbox)

class IndexAdminForm(forms.ModelForm):
    upload = forms.ImageField(required=False, label="Upload image (will be converted to base64)")

    class Meta:
        model = Index
        fields = ['name', 'titleEn', 'descEn', 'titleFa', 'descFa', 'image', 'upload','chartType','color']

    def save(self, commit=True):
        instance = super().save(commit=False)

        upload = self.cleaned_data.get('upload')
        if upload:
            file_content = upload.read()
            file_type = upload.content_type  # e.g., 'image/jpeg'
            encoded_string = base64.b64encode(file_content).decode('utf-8')
            instance.image = f"data:{file_type};base64,{encoded_string}"

        if commit:
            instance.save()
        return instance

class IndexAdmin(admin.ModelAdmin):
    form = IndexAdminForm
    readonly_fields = ['image']

admin.site.register(Index, IndexAdmin)


admin.site.register(Plan)
admin.site.register(PayZarin)

admin.site.register(Questionnaire)
admin.site.register(QuestionnaireItems)
admin.site.register(DataSerie_Questionnaire)
admin.site.register(Questionnaire_Answer)

