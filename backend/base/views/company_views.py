from rest_framework.decorators import api_view
from rest_framework.response import Response

from base.models import Company
from base.serializers import CompanySerializer


@api_view(http_method_names=['GET'])
def getCompaniesByUser(request,pk):
    user = request.user
    companies = Company.objects.filter(user_id=pk)
    serializer = CompanySerializer(companies, many=True)
    return Response(serializer.data)


