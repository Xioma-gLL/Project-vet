from rest_framework import viewsets
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Raza, Mascota
from .serializers import RazaSerializer, MascotaSerializer

class RazaViewSet(viewsets.ModelViewSet):
    queryset = Raza.objects.all()
    serializer_class = RazaSerializer
    parser_classes = (MultiPartParser, FormParser)

class MascotaViewSet(viewsets.ModelViewSet):
    queryset = Mascota.objects.all().select_related('raza')
    serializer_class = MascotaSerializer
    parser_classes = (MultiPartParser, FormParser)