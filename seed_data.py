import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from core.models import Usuario, Proyecto, Estado, Tarea
from datetime import datetime, timedelta

# Limpiar datos anteriores (opcional)
print("🗑️ Limpiando datos previos...")
Usuario.objects.all().delete()
Proyecto.objects.all().delete()
Estado.objects.all().delete()
Tarea.objects.all().delete()

# Crear Estados
print("📝 Creando Estados...")
estados_nombres = ['Por Hacer', 'En Progreso', 'En Revisión', 'Completada']
estados = {}
for nombre in estados_nombres:
    estado, created = Estado.objects.get_or_create(nombre=nombre)
    estados[nombre] = estado
    if created:
        print(f"  ✅ Estado '{nombre}' creado")
    else:
        print(f"  ℹ️ Estado '{nombre}' ya existe")

# Crear Usuarios
print("\n👤 Creando Usuarios...")
usuarios_data = [
    {'nombre': 'Juan García', 'email': 'juan@ejemplo.com', 'rol': 'admin'},
    {'nombre': 'María López', 'email': 'maria@ejemplo.com', 'rol': 'líder'},
    {'nombre': 'Carlos Martínez', 'email': 'carlos@ejemplo.com', 'rol': 'miembro'},
    {'nombre': 'Ana Rodríguez', 'email': 'ana@ejemplo.com', 'rol': 'miembro'},
]

usuarios = {}
for data in usuarios_data:
    usuario, created = Usuario.objects.get_or_create(
        email=data['email'],
        defaults={
            'nombre': data['nombre'],
            'password': 'password123',
            'rol': data['rol']
        }
    )
    usuarios[data['nombre']] = usuario
    if created:
        print(f"  ✅ Usuario '{data['nombre']}' creado")
    else:
        print(f"  ℹ️ Usuario '{data['nombre']}' ya existe")

# Crear Proyectos
print("\n📋 Creando Proyectos...")
proyectos_data = [
    {
        'nombre': 'Plataforma E-Commerce',
        'descripcion': 'Desarrollo de una plataforma de comercio electrónico completa',
        'fecha_inicio': '2026-04-01',
        'fecha_fin': '2026-08-31',
        'creado_por': usuarios['Juan García']
    },
    {
        'nombre': 'Aplicación Móvil',
        'descripcion': 'Crear aplicación móvil para gestión de tareas',
        'fecha_inicio': '2026-04-15',
        'fecha_fin': '2026-07-15',
        'creado_por': usuarios['María López']
    },
    {
        'nombre': 'Dashboard Analítica',
        'descripcion': 'Dashboard de análisis en tiempo real con gráficos',
        'fecha_inicio': '2026-05-01',
        'fecha_fin': '2026-06-30',
        'creado_por': usuarios['Juan García']
    }
]

proyectos = {}
for data in proyectos_data:
    proyecto, created = Proyecto.objects.get_or_create(
        nombre=data['nombre'],
        defaults=data
    )
    proyectos[data['nombre']] = proyecto
    if created:
        print(f"  ✅ Proyecto '{data['nombre']}' creado")
    else:
        print(f"  ℹ️ Proyecto '{data['nombre']}' ya existe")

# Crear Tareas
print("\n✅ Creando Tareas...")
hoy = datetime.now().date()

tareas_data = [
    # Para E-Commerce
    {
        'titulo': 'Diseñar base de datos',
        'descripcion': 'Crear el esquema de la base de datos para productos y órdenes',
        'fecha_vencimiento': hoy + timedelta(days=7),
        'proyecto': proyectos['Plataforma E-Commerce'],
        'usuario_asignado': usuarios['María López'],
        'estado': estados['Por Hacer']
    },
    {
        'titulo': 'Implementar autenticación',
        'descripcion': 'Sistema de login y registro con JWT',
        'fecha_vencimiento': hoy + timedelta(days=14),
        'proyecto': proyectos['Plataforma E-Commerce'],
        'usuario_asignado': usuarios['Carlos Martínez'],
        'estado': estados['En Progreso']
    },
    {
        'titulo': 'Crear carrito de compras',
        'descripcion': 'Funcionalidad completa del carrito con cálculo de totales',
        'fecha_vencimiento': hoy + timedelta(days=21),
        'proyecto': proyectos['Plataforma E-Commerce'],
        'usuario_asignado': usuarios['Ana Rodríguez'],
        'estado': estados['Por Hacer']
    },
    # Para App Móvil
    {
        'titulo': 'Diseño UI/UX',
        'descripcion': 'Mockups y prototipos de la interfaz',
        'fecha_vencimiento': hoy + timedelta(days=5),
        'proyecto': proyectos['Aplicación Móvil'],
        'usuario_asignado': usuarios['María López'],
        'estado': estados['Completada']
    },
    {
        'titulo': 'Desarrollo frontend',
        'descripcion': 'Implementar todas las pantallas en React Native',
        'fecha_vencimiento': hoy + timedelta(days=30),
        'proyecto': proyectos['Aplicación Móvil'],
        'usuario_asignado': usuarios['Carlos Martínez'],
        'estado': estados['En Progreso']
    },
    # Para Dashboard
    {
        'titulo': 'Integración de gráficos',
        'descripcion': 'Usar Chart.js o similar para los gráficos',
        'fecha_vencimiento': hoy + timedelta(days=10),
        'proyecto': proyectos['Dashboard Analítica'],
        'usuario_asignado': usuarios['Ana Rodríguez'],
        'estado': estados['En Revisión']
    },
]

for data in tareas_data:
    tarea, created = Tarea.objects.get_or_create(
        titulo=data['titulo'],
        proyecto=data['proyecto'],
        defaults=data
    )
    if created:
        print(f"  ✅ Tarea '{data['titulo']}' creada")
    else:
        print(f"  ℹ️ Tarea '{data['titulo']}' ya existe")

print("\n✨ ¡Datos de prueba cargados exitosamente!")
print(f"📊 Total de usuarios: {Usuario.objects.count()}")
print(f"📊 Total de proyectos: {Proyecto.objects.count()}")
print(f"📊 Total de tareas: {Tarea.objects.count()}")
print(f"📊 Total de estados: {Estado.objects.count()}")
