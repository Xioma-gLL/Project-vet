from rest_framework import serializers
from .models import Raza, Mascota

class RazaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Raza
        fields = '__all__'

class MascotaSerializer(serializers.ModelSerializer):
    raza_detalle = RazaSerializer(source='raza', read_only=True)
    
    class Meta:
        model = Mascota
        fields = '__all__'