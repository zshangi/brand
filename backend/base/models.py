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
        return f"{self.firstName} - {self.lastName} ({self.login_method})"

    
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
    activeBrand = models.BooleanField(default=False)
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
        return f"{self.QA07} " 
    

class DataSeries(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    brandprofile = models.ForeignKey(BrandProfile, on_delete=models.SET_NULL, null=True,blank=True)
    name = models.CharField(blank=True, null=True,max_length=100)
    percentComplete = models.IntegerField(default=0,blank=True, null=True)
    reportRequest =  models.BooleanField(default=False)
    dateReportRequest = models.DateTimeField(auto_now_add=True,blank=True, null=True,)
    reportSubmit = models.BooleanField(default=False)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.name} "    

class QuestionOverview(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True,blank=True)
    
    QA02 = models.CharField(blank=True, null=True,max_length=100)
    QA03 = models.CharField(blank=True, null=True,max_length=100)
    QA04 = models.CharField(blank=True, null=True,max_length=100)
    QA05 = models.CharField(blank=True, null=True,max_length=100)
    QA06 = models.CharField(blank=True, null=True,max_length=100)

    percentComplete =models.IntegerField(default=0,blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.percentComplete} " 



class QuestionCommiunications(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True,blank=True)
    
    QB01 =  models.IntegerField(blank=True, null=True,default=0)
    QB02 =  models.IntegerField(blank=True, null=True,default=0)
    QB03 =  models.IntegerField(blank=True, null=True,default=0)
    QB04 =  models.IntegerField(blank=True, null=True,default=0)
    QB05 =  models.IntegerField(blank=True, null=True,default=0)
    QB06 =  models.IntegerField(blank=True, null=True,default=0)
    QB07 =  models.IntegerField(blank=True, null=True,default=0)
    QB08 =  models.IntegerField(blank=True, null=True,default=0)
    QB09 =  models.IntegerField(blank=True, null=True,default=0)
    QB10 =  models.IntegerField(blank=True, null=True,default=0)
    QB11 =  models.IntegerField(blank=True, null=True,default=0)
    QB12 =  models.IntegerField(blank=True, null=True,default=0)
    QB13 =  models.IntegerField(blank=True, null=True,default=0)
    QB14 =  models.IntegerField(blank=True, null=True,default=0)
    QB15 =  models.IntegerField(blank=True, null=True,default=0)
    QB16 =  models.IntegerField(blank=True, null=True,default=0)
    QB17 =  models.IntegerField(blank=True, null=True,default=0)
    QB18 =  models.IntegerField(blank=True, null=True,default=0)
    QB19 =  models.IntegerField(blank=True, null=True,default=0)
    QB20 =  models.IntegerField(blank=True, null=True,default=0)
    QB21 =  models.IntegerField(blank=True, null=True,default=0)
    QB22 =  models.IntegerField(blank=True, null=True,default=0)
    QB23 =  models.IntegerField(blank=True, null=True,default=0)
    QB24 =  models.IntegerField(blank=True, null=True,default=0)
    
    QB25 =  models.CharField(blank=True, null=True,max_length=100)
    QB26_1 =  models.IntegerField(blank=True, null=True,default=0)
    QB26_2 =  models.IntegerField(blank=True, null=True,default=0)
    QB27 =  models.IntegerField(blank=True, null=True,default=0)
    QB28 =  models.IntegerField(blank=True, null=True,default=0)
    QB29 =  models.IntegerField(blank=True, null=True,default=0)
    QB30 =  models.IntegerField(blank=True, null=True,default=0)
    QB31 =  models.IntegerField(blank=True, null=True,default=0)
    
    QB32 =  models.CharField(blank=True, null=True,max_length=100)
    QB33_1 =  models.IntegerField(blank=True, null=True,default=0)
    QB33_2 =  models.IntegerField(blank=True, null=True,default=0)
    QB34 =  models.IntegerField(blank=True, null=True,default=0)
    QB35 =  models.IntegerField(blank=True, null=True,default=0)
    QB36 =  models.IntegerField(blank=True, null=True,default=0)
    QB37 =  models.IntegerField(blank=True, null=True,default=0)
    QB38 =  models.IntegerField(blank=True, null=True,default=0)
    
    QB39 =  models.CharField(blank=True, null=True,max_length=100)
    QB40 =  models.IntegerField(blank=True, null=True,default=0)
    QB41 =  models.IntegerField(blank=True, null=True,default=0)
    QB42 =  models.IntegerField(blank=True, null=True,default=0)
    QB43 =  models.IntegerField(blank=True, null=True,default=0)
    QB44 =  models.IntegerField(blank=True, null=True,default=0)
    QB45 =  models.IntegerField(blank=True, null=True,default=0)
    
    QB46 =  models.IntegerField(blank=True, null=True,default=0)
    QB47 =  models.IntegerField(blank=True, null=True,default=0)

    percentComplete =models.IntegerField(default=0,blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.percentComplete}"    



class QuestionSalesProcess(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True,blank=True)
    QC01 = models.IntegerField(blank=True, null=True,default=0)
    QC02 = models.IntegerField(blank=True, null=True,default=0)
    QC03 = models.IntegerField(blank=True, null=True,default=0)
    QC04 = models.IntegerField(blank=True, null=True,default=0)
    QC05 = models.IntegerField(blank=True, null=True,default=0)
    QC06 = models.IntegerField(blank=True, null=True,default=0)
    QC07 = models.IntegerField(blank=True, null=True,default=0)
    QC08 = models.CharField(blank=True, null=True,max_length=100)

    QC08_email = models.BooleanField(default=False)
    QC09_email = models.CharField(blank=True, null=True,max_length=100)
    QC10_email = models.CharField(blank=True, null=True,max_length=100)
    QC11_email = models.CharField(blank=True, null=True,max_length=100)
    QC12_email = models.CharField(blank=True, null=True,max_length=100)

    
    QC08_virtualMessenger = models.BooleanField(default=False)
    QC09_virtualMessenger = models.CharField(blank=True, null=True,max_length=100)
    QC10_virtualMessenger = models.CharField(blank=True, null=True,max_length=100)
    QC11_virtualMessenger = models.CharField(blank=True, null=True,max_length=100)
    QC12_virtualMessenger = models.CharField(blank=True, null=True,max_length=100)

    QC08_tel = models.BooleanField(default=False)
    QC09_tel = models.CharField(blank=True, null=True,max_length=100)
    QC10_tel = models.CharField(blank=True, null=True,max_length=100)
    QC11_tel = models.CharField(blank=True, null=True,max_length=100)
    QC12_tel = models.CharField(blank=True, null=True,max_length=100)

    QC08_sms = models.BooleanField(default=False)
    QC09_sms = models.CharField(blank=True, null=True,max_length=100)
    QC10_sms = models.CharField(blank=True, null=True,max_length=100)
    QC11_sms = models.CharField(blank=True, null=True,max_length=100)
    QC12_sms = models.CharField(blank=True, null=True,max_length=100)

    QC08_inperson = models.BooleanField(default=False)
    QC09_inperson = models.CharField(blank=True, null=True,max_length=100)
    QC10_inperson = models.CharField(blank=True, null=True,max_length=100)
    QC11_inperson = models.CharField(blank=True, null=True,max_length=100)
    QC12_inperson = models.CharField(blank=True, null=True,max_length=100)

    QC08_socialMedia = models.BooleanField(default=False)
    QC09_socialMedia = models.CharField(blank=True, null=True,max_length=100)
    QC10_socialMedia = models.CharField(blank=True, null=True,max_length=100)
    QC11_socialMedia = models.CharField(blank=True, null=True,max_length=100)
    QC12_socialMedia = models.CharField(blank=True, null=True,max_length=100)

    QC08_siteForm = models.BooleanField(default=False)
    QC09_siteForm = models.CharField(blank=True, null=True,max_length=100)
    QC10_siteForm = models.CharField(blank=True, null=True,max_length=100)
    QC11_siteForm = models.CharField(blank=True, null=True,max_length=100)
    QC12_siteForm = models.CharField(blank=True, null=True,max_length=100)

    QC08_other = models.BooleanField(default=False)
    QC09_other = models.CharField(blank=True, null=True,max_length=100)
    QC10_other = models.CharField(blank=True, null=True,max_length=100)
    QC11_other = models.CharField(blank=True, null=True,max_length=100)
    QC12_other = models.CharField(blank=True, null=True,max_length=100)


    percentComplete =models.IntegerField(default=0,blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.percentComplete} " 


class QuestionSystemCapacity(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True,blank=True)
    QD01 = models.CharField(blank=True, null=True,max_length=100)
    QD02 = models.CharField(blank=True, null=True,max_length=100)
    QD03 =  models.CharField(blank=True, null=True,max_length=100)
    QD04 =  models.CharField(blank=True, null=True,max_length=100)
    QD05 = models.CharField(blank=True, null=True,max_length=100)

    percentComplete =models.IntegerField(default=0,blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.percentComplete} " 
    

class QuestionFeedback(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True,blank=True)
    QE01 = models.IntegerField(blank=True, null=True,default=0)
    QE02 = models.IntegerField(blank=True, null=True,default=0)
    QE03 = models.IntegerField(blank=True, null=True,default=0)
    QE04 = models.IntegerField(blank=True, null=True,default=0)
    QE05 = models.IntegerField(blank=True, null=True,default=0)
    QE06 = models.IntegerField(blank=True, null=True,default=0)
    QE07 = models.IntegerField(blank=True, null=True,default=0)
    QE08 = models.IntegerField(blank=True, null=True,default=0)
    QE09 = models.IntegerField(blank=True, null=True,default=0)
    QE10 = models.IntegerField(blank=True, null=True,default=0)
    QE11 = models.IntegerField(blank=True, null=True,default=0)
    QE12 = models.IntegerField(blank=True, null=True,default=0)
    QE13 = models.IntegerField(blank=True, null=True,default=0)
    QE14 = models.IntegerField(blank=True, null=True,default=0)
    QE15 = models.CharField(blank=True, null=True,max_length=100)
    QE15_type = models.CharField(blank=True, null=True,max_length=100)
    QE16 = models.IntegerField(blank=True, null=True,default=0)

    percentComplete =models.IntegerField(default=0,blank=True, null=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.percentComplete} "     
# Report            

class Report(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    dataseries = models.ForeignKey(DataSeries, on_delete=models.SET_NULL, null=True,blank=True)
    name = models.CharField(blank=True, null=True,max_length=100)
    file = models.TextField(blank=True, null=True)
    creator = models.ForeignKey(User, on_delete=models.SET_NULL, null=True,blank=True)
    createdAt = models.DateTimeField(auto_now_add=True,blank=True, null=True,)

    def __str__(self):
        return f"{self.name} " 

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
        return self.name 
    
    
#plan and order

#Plan  
class Plan(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    name= models.CharField(max_length=200, null=True)
    duration = models.CharField(max_length=200, null=True)
    price = models.CharField(max_length=200, null=True)
    withConsultant = models.BooleanField(default=False)
    createdAt = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name 
    
class Order(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    plan = models.ForeignKey(Plan, on_delete=models.SET_NULL, null=True, blank=True)
    price = models.CharField(max_length=200, null=True)
    createdAt = models.DateTimeField(auto_now_add=True)
    isPaid = models.BooleanField(default=False)
    paidAt = models.DateTimeField(auto_now_add=False, null=True, blank=True)
    isDelivered = models.BooleanField(default=False)
    deliveredAt = models.DateTimeField(
        auto_now_add=False, null=True, blank=True)
    
    def __str__(self):
        return self.name  

        
class PayZarin(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    order = models.OneToOneField(
        Order, on_delete=models.CASCADE, null=True, blank=True)
    payment_idRef = models.CharField(max_length=200, null=True, blank=True)
    price = models.CharField(max_length=200, null=True, blank=True)
    createdAt = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.customer_id)       
    
    