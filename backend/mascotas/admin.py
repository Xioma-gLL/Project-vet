from django.contrib import admin
from .models import Raza, Mascota

@admin.register(Raza)
class RazaAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'origen']
    search_fields = ['nombre', 'origen']

@admin.register(Mascota)
class MascotaAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'tipo', 'edad', 'precio', 'raza']
    list_filter = ['tipo', 'raza']
    search_fields = ['nombre']