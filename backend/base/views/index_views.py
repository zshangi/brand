from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import Index
from base.serializers import IndexSerializer

@api_view(['POST'])
def getIndexByname(request):
    data = json.loads(request.body)
    print(data)
    name = data.get('name')
    index = Index.objects.get(name = name)
    serializer = IndexSerializer(index, many=False)
    return Response(serializer.data)


        
