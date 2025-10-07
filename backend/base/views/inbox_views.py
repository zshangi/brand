from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
import json
from base.models import Inbox
from base.serializers import InboxSerializer
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required

@api_view(http_method_names=['GET'])
def getInboxbyNumber(request,pk):
    inbox = Inbox.objects.filter(number_inbox=pk)
    serializer = InboxSerializer(inbox, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getInboxByReciever(request,pk):
    inbox = Inbox.objects.filter(receiver_id=pk)
    serializer = InboxSerializer(inbox, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getInboxBySender(request,pk):
    inbox = Inbox.objects.filter(sender_id=pk)
    serializer = InboxSerializer(inbox, many=True)
    return Response(serializer.data)

@api_view(http_method_names=['GET'])
def getIsNotReadedInboxByReciever(request,pk):
    inbox = Inbox.objects.filter(receiver_id=pk,isReaded = False)
    serializer = InboxSerializer(inbox, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def read_inbox(request, pk):
    try:
        inbox = Inbox.objects.get(id=pk)
        readed = inbox.isReaded
        if readed == True:
            inbox.isReaded = False
        else:
            inbox.isReaded = True
        inbox.save()
        userId = inbox.receiver_id
        print("userId",userId)
        inboxReciever = Inbox.objects.filter(receiver_id=userId)
        serializer = InboxSerializer(inboxReciever,many=True)
        return Response(serializer.data)
    except Inbox.DoesNotExist:
        return JsonResponse({'error': 'Inbox not found'}, status=404)

@api_view(['POST'])
def archive_inbox(request, pk):
    try:
        inbox = Inbox.objects.get(id=pk)
        archived = inbox.isArchived
        if archived == True:
            inbox.isArchived = False
        else:
            inbox.isArchived = True
        inbox.save()
        userId = inbox.receiver_id
        print("userId",userId)
        inboxReciever = Inbox.objects.filter(receiver_id=userId)
        serializer = InboxSerializer(inboxReciever,many=True)
        return Response(serializer.data)
    except Inbox.DoesNotExist:
        return JsonResponse({'error': 'Inbox not found'}, status=404)

@api_view(['POST'])
def del_inbox(request, pk):
    try:
        inbox = Inbox.objects.get(id=pk)
        deleted = inbox.isDeleted
        if deleted == True:
            inbox.isDeleted = False
        else:
            inbox.isDeleted = True
        inbox.save()
        userId = inbox.receiver_id
        print("userId",userId)
        inboxReciever = Inbox.objects.filter(receiver_id=userId)
        serializer = InboxSerializer(inboxReciever,many=True)
        return Response(serializer.data)
    except Inbox.DoesNotExist:
        return JsonResponse({'error': 'Inbox not found'}, status=404)
  
@api_view(['POST'])
def star_inbox(request, pk):
    try:
        inbox = Inbox.objects.get(id=pk)
        stared = inbox.isStared
        if stared == True:
            inbox.isStared = False
        else:
            inbox.isStared = True
        inbox.save()
        userId = inbox.receiver_id
        print("userId",userId)
        inboxReciever = Inbox.objects.filter(receiver_id=userId)
        serializer = InboxSerializer(inboxReciever,many=True)
        return Response(serializer.data)
    except Inbox.DoesNotExist:
        return JsonResponse({'error': 'Inbox not found'}, status=404)
          
@csrf_exempt
def add_inbox(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        sender = data.get('sender')
        reciever = data.get('reciever')
        subject = data.get('subject')
        content = data.get('content')
        number_inbox = data.get('number_inbox')

        # Find or create the company
        inbox, created = Inbox.objects.get_or_create(number_inbox=number_inbox)

      
        # Fetch updated list of brand profiles for the user
        inbox = Inbox.objects.filter(number_inbox=number_inbox)

        serializer = InboxSerializer(inbox, many=False)
        return Response(serializer.data)
    return JsonResponse({'error': 'Invalid request'}, status=400)


