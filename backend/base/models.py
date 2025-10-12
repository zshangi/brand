from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta

from django.db import models
from django.contrib.auth.models import User

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    verification_code = models.CharField(max_length=6, blank=True, null=True)
    code_expires_at = models.DateTimeField(blank=True, null=True)
    firstName = models.CharField(blank=True, null=True, max_length=100)
    lastName = models.CharField(blank=True, null=True, max_length=100)
    Mobile = models.CharField(blank=True, null=True, max_length=100)
    workPhone = models.CharField(blank=True, null=True, max_length=100)
    education = models.CharField(blank=True, null=True, max_length=100)
    jobPosition = models.CharField(blank=True, null=True, max_length=100)
    organization = models.CharField(blank=True, null=True, max_length=100)
    postBox = models.CharField(blank=True, null=True, max_length=100)
    country = models.CharField(blank=True, null=True, max_length=100)
    city = models.CharField(blank=True, null=True, max_length=100)
    address = models.CharField(blank=True, null=True, max_length=100)
    professionalBio = models.TextField(blank=True, null=True)
    image = models.TextField(blank=True, null=True)
    resume = models.TextField(blank=True, null=True)
    guide_shown = models.BooleanField(default=False)
    guideAnalysis_shown = models.BooleanField(default=False)
    guideBrands_shown = models.BooleanField(default=False)
    exampleChart_shown = models.BooleanField(default=False)
    have_subscription = models.BooleanField(default=False)
    percentComplete =models.IntegerField(default=0,blank=True, null=True)


    # New field to track the login method
    LOGIN_METHOD_CHOICES = [
        ('google', 'Google'),
        ('facebook', 'Facebook'),
        ('linkedin', 'LinkedIn'),
        ('email', 'Email'),  # Add other login methods as needed
    ]
    login_method = models.CharField(max_length=10, choices=LOGIN_METHOD_CHOICES, default='email')

    def is_code_expired(self):
        return timezone.now() > self.code_expires_at

    def __str__(self):
        return f"{self.user.username} ({self.login_method})"

    
class Company(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    name= models.CharField(max_length=200, null=True)
    typeCompany = models.CharField(max_length=200, null=True)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True,blank=True)
    createdAt = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
    
class BrandProfile(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    name = models.CharField(max_length=100)
    company = models.ForeignKey(Company, on_delete=models.SET_NULL, null=True,blank=True)
    offering_type = models.CharField(blank=True, null=True,max_length=100)
    business_type = models.CharField(blank=True, null=True,max_length=500)
    business_operation_type = models.CharField(blank=True, null=True,max_length=100)
    industry = models.CharField(blank=True, null=True,max_length=100)
    years_in_operation = models.CharField(blank=True, null=True,max_length=100)
    years_in_business_unit = models.CharField(blank=True, null=True,max_length=100)
    employee_count = models.CharField(blank=True, null=True,max_length=100)
    currency = models.CharField(blank=True, null=True,max_length=100)
    logo_image = models.TextField(blank=True, null=True)
    resume = models.TextField(blank=True, null=True)
    organization_post_box = models.CharField(blank=True, null=True,max_length=255)
    work_phone = models.CharField(blank=True, null=True,max_length=20)
    postal_address = models.TextField(blank=True, null=True)
    website = models.CharField(max_length=100,blank=True, null=True)
    facebook = models.CharField(max_length=100,blank=True, null=True)
    instagram = models.CharField(max_length=100,blank=True, null=True)
    youtube = models.CharField(max_length=100,blank=True, null=True)
    linkedin = models.CharField(max_length=100,blank=True, null=True)
    business_market_description = models.CharField(blank=True, null=True,max_length=100)
    serious_competitors_count = models.CharField(blank=True, null=True,max_length=100)
    serious_competitors_num = models.CharField(blank=True, null=True,max_length=100)
    percentComplete =models.IntegerField(default=0,blank=True, null=True)
    is_submitted = models.BooleanField(default=False)
    activeBrand = models.BooleanField(default=False)
    has_dataseries = models.BooleanField(default=False)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.name} - {self.business_type} - {self.industry}"    
    


class InitialSettingBrand(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    brandprofile = models.ForeignKey(BrandProfile, on_delete=models.SET_NULL, null=True,blank=True)
    QA07 = models.CharField(blank=True, null=True,max_length=100)
    timeInterval = models.CharField(blank=True, null=True,max_length=500)
    QA01 = models.CharField(blank=True, null=True,max_length=100)
    QA08 = models.CharField(blank=True, null=True,max_length=100)
    typeQA07 = models.CharField(blank=True, null=True,max_length=100)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True,blank=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.createdAt} " 
    

class DataSeries(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    brandprofile = models.ForeignKey(BrandProfile, on_delete=models.SET_NULL, null=True,blank=True)
    name = models.CharField(blank=True, null=True,max_length=100)
    percentComplete = models.IntegerField(default=0,blank=True, null=True)
    reportRequest =  models.BooleanField(default=False)
    dateReportRequest = models.DateTimeField(auto_now_add=True,blank=True, null=True,)
    reportSubmit = models.BooleanField(default=False)
    start_date = models.DateField(blank=True, null=True)
    end_date = models.DateField(blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.name} "    

class Questionnaire(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    nameEn = models.CharField(blank=True, null=True,max_length=100)
    nameFa= models.CharField(blank=True, null=True,max_length=100)
    descEn = models.CharField(blank=True, null=True,max_length=200)
    descFa = models.CharField(blank=True, null=True,max_length=200)
    numberItems= models.CharField(blank=True, null=True,max_length=5)
    color = models.CharField(blank=True, null=True,max_length=10)


    def __str__(self):
        return f"{self.nameEn} " 

class DataSerie_Questionnaire(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True,blank=True)
    questionnaire = models.ForeignKey(Questionnaire, on_delete=models.SET_NULL, null=True,blank=True)
    numberComplete =models.IntegerField(default=0,blank=True, null=True)
    percentComplete =models.IntegerField(default=0,blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.percentComplete} "      
    
class QuestionnaireItems(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    QuestionID = models.CharField(blank=True, null=True,max_length=10)
    questionNumber = models.IntegerField(default=0,blank=True, null=True)
    position = models.IntegerField(default=0,blank=True, null=True)
    indexEn = models.CharField(blank=True, null=True,max_length=100)
    indexFa= models.CharField(blank=True, null=True,max_length=100)
    questionnaire = models.ForeignKey(Questionnaire, on_delete=models.SET_NULL, null=True,blank=True)
    textRadioEn =  models.CharField(blank=True, null=True,max_length=500)
    textRadioFa =  models.CharField(blank=True, null=True,max_length=500)
    questionEn = models.CharField(blank=True, null=True,max_length=500)
    questionFa = models.CharField(blank=True, null=True,max_length=500)
    questionType = models.CharField(blank=True, null=True,max_length=50)
    answerType = models.CharField(blank=True, null=True,max_length=50)
    questionInsideFa = models.CharField(blank=True, null=True,max_length=50)
    questionInsideEn = models.CharField(blank=True, null=True,max_length=50)
    questionHelpEn = models.CharField(blank=True, null=True,max_length=500)
    questionHelpFa = models.CharField(blank=True, null=True,max_length=500)
    step = models.CharField(blank=True, null=True,max_length=5)
    dependency = models.CharField(blank=True, null=True,max_length=5)
    def __str__(self):
        return f"{self.questionFa} " 
    
class Questionnaire_Answer(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True, blank=True)
    questionnaireItems = models.ForeignKey(QuestionnaireItems, on_delete=models.SET_NULL, null=True, blank=True)
    answer = models.TextField(blank=True, null=True)
    is_valid = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        try:
            brand_name = self.dataseries.brandprofile.name if self.dataseries and self.dataseries.brandprofile else "—"
        except AttributeError:
            brand_name = "—"
        
        ds_name = getattr(self.dataseries, 'name', '—') if self.dataseries else "—"
        qi = self.questionnaireItems
        question_text = "—"
        if qi:
            question_text = qi.questionFa or qi.questionEn or f"Q{qi.questionNumber}"
        
        return f"Answer: {brand_name} / {ds_name} "


# Report            

class Report(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ManyToManyField('DataSeries', blank=True)  # تغییر اصلی این خط است
    name = models.CharField(blank=True, null=True, max_length=200)
    file = models.TextField(blank=True, null=True)
    creator = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    createdAt = models.DateTimeField(auto_now_add=True, blank=True, null=True)

    def __str__(self):
        return f"{self.name}"

class ReportSection(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    report = models.ForeignKey(Report, on_delete=models.SET_NULL, null=True,blank=True)
    title = models.CharField(blank=True, null=True,max_length=100)
    top_text = models.TextField(blank=True, null=True)
    bottom_text = models.TextField(blank=True, null=True)
    image = models.TextField(blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.title} "      


class Inbox(models.Model):
    id = models.AutoField(primary_key=True, editable=False)
    number_inbox = models.CharField(max_length=100, blank=True, null=True)
    sender = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="sent_messages")
    receiver = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="received_messages")
    subject = models.TextField(blank=True, null=True)
    content = models.TextField(blank=True, null=True)
    isReaded =  models.BooleanField(default=False)
    isStared =  models.BooleanField(default=False)
    isArchived = models.BooleanField(default=False)
    isDeleted =  models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        sender_last_name = self.sender.last_name if self.sender else "Unknown Sender"
        return f"{self.number_inbox} - {sender_last_name}"
    
    
    
#Request Demo   
class RequestDemo(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    firstName= models.CharField(max_length=200, null=True)
    lastName = models.CharField(max_length=200, null=True)
    email = models.CharField(max_length=200, null=True)
    phone = models.CharField(max_length=200, null=True)
    country = models.CharField(max_length=200, null=True)
    comanyName = models.CharField(max_length=200, null=True)
    desc = models.CharField(max_length=1000, null=True)

    createdAt = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.email 
    
    
#plan and order

#Plan  
class Plan(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    name= models.CharField(max_length=200, null=True)
    duration = models.CharField(max_length=200, null=True)
    price = models.BigIntegerField(blank=True, null=True,default=0)
    withConsultant = models.BooleanField(default=False)
    createdAt = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name 
    


        
class PayZarin(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    plan = models.ForeignKey(Plan, on_delete=models.SET_NULL, null=True, blank=True)
    price = models.BigIntegerField(blank=True, null=True,default=0)
    isPaid = models.BooleanField(default=False)
    paidAt = models.DateTimeField(auto_now_add=False, null=True, blank=True)
    ref_id = models.CharField(max_length=200, null=True, blank=True)
    createdAt = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.ref_id)       
    
    
# index
class Index(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    name= models.CharField(max_length=200, null=True)
    chartType = models.CharField(max_length=200, null=True)
    color = models.CharField(max_length=200, null=True)
    titleEn = models.CharField(max_length=200, null=True)
    descEn = models.TextField(blank=True, null=True)
    titleFa = models.CharField(max_length=200, null=True)
    descFa = models.TextField(blank=True, null=True)
    image = models.TextField(blank=True)  # Now it's just a URL or path
    createdAt = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return self.name    
    