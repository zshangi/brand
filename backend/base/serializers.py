from django.db.models import fields
from django.contrib.auth.models import User

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework import serializers
from base.models import Company,BrandProfile,InitialSettingBrand,DataSeries,QuestionOverview,QuestionCommiunications,QuestionSalesProcess,QuestionSystemCapacity,QuestionFeedback,Report,ReportSection,UserProfile,Inbox,RequestDemo,Index,QuestionAffiliateRetails,PayZarin,Questionnaire,DataSerie_Questionnaire,QuestionnaireItems,Questionnaire_Answers



class UserSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField(read_only=True)
    _id = serializers.SerializerMethodField(read_only=True)
    isAdmin = serializers.SerializerMethodField(read_only=True)
    has_password = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', '_id', 'username', 'email', 'name', 'isAdmin','has_password']

    def get_name(self, obj):
        name = obj.first_name

        if name == "":
            name = obj.email
        return name

    def get__id(self, obj):
        return obj.id

    def get_isAdmin(self, obj):
        return obj.is_staff

    def get_has_password(self, obj):
        return obj.has_usable_password()  # returns True if password is set
    
class UserSerializerWithToken(UserSerializer):
    token = serializers.SerializerMethodField(read_only=True)
    has_password = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', '_id', 'username', 'email', 'name', 'isAdmin', 'token','has_password']

    def get_token(self, obj):
        token = RefreshToken.for_user(obj)
        return str(token.access_token)
    
    def get_has_password(self, obj):
        return obj.has_usable_password()  # returns True if password is set
class CompanySerializer(serializers.ModelSerializer):

    class Meta:
        model = Company
        fields = '__all__'

class QuestionnaireSerializer(serializers.ModelSerializer):

    class Meta:
        model = Questionnaire
        fields = '__all__'    

class DataSerie_QuestionnaireSerializer(serializers.ModelSerializer):

    class Meta:
        model = DataSerie_Questionnaire
        fields = '__all__'    

class QuestionnaireItemsSerializer(serializers.ModelSerializer):
    questionnaire = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = QuestionnaireItems
        fields = '__all__'

    def get_questionnaire(self, obj):
        return QuestionnaireSerializer(obj.questionnaire, many=False).data


class QuestionnaireAnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Questionnaire_Answers
        fields = ['_id', 'dataseries', 'questionnaireItems', 'answer', 'createdAt']



class InitialSettingBrandSerializer(serializers.ModelSerializer):

    class Meta:
        model = InitialSettingBrand
        fields = '__all__'    

class BrandProfileSerializer(serializers.ModelSerializer):
    company = serializers.SerializerMethodField(read_only=True)
    initialsettingbrand = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = BrandProfile
        fields = '__all__'

    def get_company(self, obj):
        return CompanySerializer(obj.company, many=False).data

    def get_initialsettingbrand(self, obj):
        initial_settings = InitialSettingBrand.objects.filter(brandprofile=obj).first()
        if initial_settings:
            return InitialSettingBrandSerializer(initial_settings, many=False).data
        else:
            return None  # Return None instead of 'null'

    
# Question
class QuestionOverviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionOverview
        fields = '__all__'

class QuestionCommiunicationsSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionCommiunications
        fields = '__all__'        

class QuestionAffiliateRetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionAffiliateRetails
        fields = '__all__'  
        
class QuestionSalesProcessSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionSalesProcess
        fields = '__all__'   

class QuestionFeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionFeedback
        fields = '__all__'  

class QuestionSystemCapacitySerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionSystemCapacity
        fields = '__all__'                  
# Report
class ReportSectionSerializer(serializers.ModelSerializer):

    class Meta:
        model = ReportSection
        fields = '__all__'  

class SimpleReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = ('_id', 'name','file', 'createdAt')  # Only include essential fields here
class SimpleDataSeriesSerializer(serializers.ModelSerializer):
    class Meta:
        model = DataSeries
        fields = ['_id', 'name']  # یا هر فیلدی که لازم داری
class ReportSerializer(serializers.ModelSerializer):
    # reportsection = serializers.SerializerMethodField(read_only=True)
    dataseries = SimpleDataSeriesSerializer(many=True, read_only=True)

    class Meta:
        model = Report
        fields = '__all__'

    # def get_reportsection(self, obj):
    #     report_data = ReportSection.objects.filter(report=obj)
    #     return ReportSectionSerializer(report_data, many=True).data if report_data else None

# DataSeries
class DataSeriesSerializer(serializers.ModelSerializer):
    brandprofile = serializers.SerializerMethodField(read_only=True)
    questionoverview = serializers.SerializerMethodField(read_only=True)
    questioncommiunications = serializers.SerializerMethodField(read_only=True)
    questionsalesprocess = serializers.SerializerMethodField(read_only=True)
    questionsystemcapacity = serializers.SerializerMethodField(read_only=True)
    questionfeedback = serializers.SerializerMethodField(read_only=True)
    questionaffiliateretails=serializers.SerializerMethodField(read_only=True)
    report = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = DataSeries
        fields = '__all__'
    
    def get_brandprofile(self,obj):
        return BrandProfileSerializer(obj.brandprofile,many=False).data    

    def get_report(self, obj):
        # Use SimpleReportSerializer to avoid circular reference
        report_data = Report.objects.filter(dataseries=obj).first()
        return SimpleReportSerializer(report_data, many=False).data if report_data else None


    def get_questionoverview(self, obj):
        initial_settings = QuestionOverview.objects.filter(dataseries=obj).first()
        if initial_settings:
            return QuestionOverviewSerializer(initial_settings, many=False).data
        else:
            return None  # Return None instead of 'null'
    
    def get_questioncommiunications(self, obj):
        initial_settings = QuestionCommiunications.objects.filter(dataseries=obj).first()
        if initial_settings:
            return QuestionCommiunicationsSerializer(initial_settings, many=False).data
        else:
            return None  # Return None instead of 'null'     
    
    def get_questionaffiliateretails(self, obj):
        initial_settings = QuestionAffiliateRetails.objects.filter(dataseries=obj).first()
        if initial_settings:
            return QuestionAffiliateRetailsSerializer(initial_settings, many=False).data
        else:
            return None  # Return None instead of 'null'  
    
    def get_questionsalesprocess(self, obj):
        initial_settings = QuestionSalesProcess.objects.filter(dataseries=obj).first()
        if initial_settings:
            return QuestionSalesProcessSerializer(initial_settings, many=False).data
        else:
            return None  # Return None instead of 'null'  
        
    def get_questionsystemcapacity(self, obj):
        QD = QuestionSystemCapacity.objects.filter(dataseries=obj).first()
        if QD:
            return QuestionSystemCapacitySerializer(QD, many=False).data
        else:
            return None  # Return None instead of 'null'   
        
    def get_questionfeedback(self, obj):
        QE = QuestionFeedback.objects.filter(dataseries=obj).first()
        if QE:
            return QuestionFeedbackSerializer(QE, many=False).data
        else:
            return None  # Return None instead of 'null'        



# # Report
# class ReportSectionSerializer(serializers.ModelSerializer):

#     class Meta:
#         model = ReportSection
#         fields = '__all__'  

# class ReportSerializer(serializers.ModelSerializer):
#     reportsection = serializers.SerializerMethodField(read_only=True)
#     dataseries = serializers.SerializerMethodField(read_only=True)
#     class Meta:
#         model = Report
#         fields = '__all__'

#     def get_dataseries(self, obj):
#         return DataSeriesSerializer(obj.dataseries, many=False).data
    
#     def get_reportsection(self,obj):
#         report_data = ReportSection.objects.filter(report=obj)
#         if report_data:
#             return ReportSectionSerializer(report_data, many=True).data
#         else:
#             return None  # Return None instead of 'null'    


class UserProfileSerializer(serializers.ModelSerializer):
    user = serializers.SerializerMethodField(read_only=True)
    
    class Meta:
        model = UserProfile
        fields = '__all__' 

    def get_user(self,obj):
        return UserSerializer(obj.user,many=False).data    
    
  
  
class InboxSerializer(serializers.ModelSerializer):
    sender = serializers.SerializerMethodField(read_only=True)
    receiver = serializers.SerializerMethodField(read_only=True)

    
    class Meta:
        model = Inbox
        fields = '__all__' 

    def get_sender(self,obj):
        return UserSerializer(obj.sender,many=False).data     
    def get_receiver(self,obj):
        return UserSerializer(obj.receiver,many=False).data        
  
  
class RequestDemoSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = RequestDemo
        fields = '__all__' 


class IndexSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Index
        fields = '__all__'   
    
    
    

class PayZarinSerializer(serializers.ModelSerializer):
    planName = serializers.CharField(source='plan.name', read_only=True)
    duration = serializers.IntegerField(source='plan.duration', read_only=True)

    class Meta:
        model = PayZarin
        fields = ['_id', 'ref_id', 'price', 'paidAt', 'createdAt', 'planName', 'duration']