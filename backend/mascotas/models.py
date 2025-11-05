from django.db import models

class Raza(models.Model):
    nombre = models.CharField(max_length=100)
    origen = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)
    imagen = models.ImageField(upload_to='razas/', blank=True, null=True)
    
    class Meta:
        verbose_name = 'Raza'
        verbose_name_plural = 'Razas'
    
    def __str__(self):
        return self.nombre

class Mascota(models.Model):
    TIPO_CHOICES = [
        ('perro', 'Perro'),
        ('gato', 'Gato'),
        ('ave', 'Ave'),
        ('otro', 'Otro'),
    ]
    
    nombre = models.CharField(max_length=100)
    tipo = models.CharField(max_length=20, choices=TIPO_CHOICES)
    edad = models.IntegerField(help_text='Edad en meses')
    precio = models.DecimalField(max_digits=10, decimal_places=2)
    raza = models.ForeignKey(Raza, on_delete=models.CASCADE, related_name='mascotas')
    imagen = models.ImageField(upload_to='mascotas/', blank=True, null=True)
    
    class Meta:
        verbose_name = 'Mascota'
        verbose_name_plural = 'Mascotas'
    
    def __str__(self):
        return f"{self.nombre} - {self.tipo}"