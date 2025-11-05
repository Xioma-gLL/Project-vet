from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter  # ← Importación correcta
from mascotas.views import RazaViewSet, MascotaViewSet

# Crear el router
router = DefaultRouter()
router.register(r'razas', RazaViewSet, basename='raza')
router.register(r'mascotas', MascotaViewSet, basename='mascota')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
