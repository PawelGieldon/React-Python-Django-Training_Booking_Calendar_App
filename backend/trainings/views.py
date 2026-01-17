from rest_framework import viewsets
from .models import Training
from .serializers import TrainingSerializer
from rest_framework.permissions import IsAuthenticated

class TrainingViewSet(viewsets.ModelViewSet):
    queryset = Training.objects.all()
    serializer_class = TrainingSerializer
    permission_classes = [IsAuthenticated]
