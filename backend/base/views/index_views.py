from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import Index
from base.serializers import IndexSerializer

@api_view(http_method_names=['GET'])
def getIndex(request):
    index = Index.objects.all()
    serializer = IndexSerializer(index, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def getIndexByname(request):
    data = json.loads(request.body)
    name = data.get('name')
    index = Index.objects.get(name = name)
    serializer = IndexSerializer(index, many=False)
    return Response(serializer.data)


        
