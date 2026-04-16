# 📊 Sistema de Gestión de Proyectos

Un sistema integral de gestión de proyectos y tareas, construido con **Django** REST API (Backend) y **Angular** (Frontend). Permite a los usuarios crear proyectos, gestionar tareas, asignar responsables y monitorear el estado de avance.

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [API Endpoints](#api-endpoints)
- [Desarrollo](#desarrollo)
- [Troubleshooting](#troubleshooting)

---

## ✨ Características

- 👥 **Gestión de Usuarios**: Crear y gestionar usuarios con diferentes roles
- 📁 **Gestión de Proyectos**: Crear, editar y eliminar proyectos con fechas de inicio y fin
- ✅ **Gestión de Tareas**: Crear tareas, asignarlas a usuarios y trackear su estado
- 📊 **Estados de Tareas**: Control del ciclo de vida de las tareas
- 🔗 **API REST**: Backend totalmente funcional con Django REST Framework
- 🎨 **Frontend Moderno**: Interfaz responsiva con Angular 21

---

## 🔧 Requisitos Previos

### Backend
- **Python 3.9+**
- **PostgreSQL 12+** (base de datos recomendada)
- **pip** (gestor de paquetes de Python)
- **Virtual Environment** (venv o similar)

### Frontend
- **Node.js 18+**
- **npm 9+** o **yarn**

### Sistema Operativo
- macOS, Linux o Windows (con WSL2)

---

## 🚀 Instalación

### 1️⃣ Clonar el Repositorio

```bash
git clone <tu-repositorio-url>
cd gestor_proyectos
```

### 2️⃣ Configurar Base de Datos PostgreSQL

#### En macOS (con Homebrew):

```bash
# Instalar PostgreSQL si no está instalado
brew install postgresql@15

# Iniciar el servicio de PostgreSQL
brew services start postgresql@15

# Acceder a PostgreSQL
psql postgres
```

#### En Linux:

```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib

# Iniciar el servicio
sudo systemctl start postgresql
```

#### Crear Base de Datos y Usuario:

```sql
-- Conectarse a PostgreSQL
psql postgres

-- Dentro de PostgreSQL:
CREATE USER gestor_user WITH PASSWORD 'tu_password_segura';
CREATE DATABASE gestor_db OWNER gestor_user;
ALTER ROLE gestor_user SET client_encoding TO 'utf8';
ALTER ROLE gestor_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE gestor_user SET default_transaction_deferrable TO on;
ALTER ROLE gestor_user SET timezone TO 'UTC';

-- Dar permisos
GRANT ALL PRIVILEGES ON DATABASE gestor_db TO gestor_user;

-- Salir
\q
```

### 3️⃣ Configurar Backend (Django)

```bash
# Navegar al directorio del proyecto
cd gestor_proyectos

# Crear virtual environment
python3 -m venv venv

# Activar virtual environment
# En macOS/Linux:
source venv/bin/activate

# En Windows:
# venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt
```

### 4️⃣ Configurar Variables de Entorno

```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales
nano .env
```

**Contenido del .env:**

```
DEBUG=True
SECRET_KEY=tu-secret-key-aqui

DATABASE_ENGINE=django.db.backends.postgresql
DATABASE_NAME=gestor_db
DATABASE_USER=gestor_user
DATABASE_PASSWORD=tu_password_segura
DATABASE_HOST=localhost
DATABASE_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:4200
API_PORT=8000
```

### 5️⃣ Aplicar Migraciones de Base de Datos

```bash
# Dentro del virtual environment
python manage.py migrate

# Crear superusuario (opcional, para admin)
python manage.py createsuperuser
```

### 6️⃣ Instalar Dependencias Frontend

```bash
cd frontend
npm install
```

---

## ⚙️ Configuración

### Modificar settings.py (Backend)

Si deseas usar las variables de entorno, actualiza `backend/settings.py`:

```python
import os
from dotenv import load_dotenv

load_dotenv()

DATABASES = {
    'default': {
        'ENGINE': os.getenv('DATABASE_ENGINE'),
        'NAME': os.getenv('DATABASE_NAME'),
        'USER': os.getenv('DATABASE_USER'),
        'PASSWORD': os.getenv('DATABASE_PASSWORD'),
        'HOST': os.getenv('DATABASE_HOST'),
        'PORT': os.getenv('DATABASE_PORT'),
    }
}

DEBUG = os.getenv('DEBUG', False)
SECRET_KEY = os.getenv('SECRET_KEY')
```

Instala `python-dotenv`:

```bash
pip install python-dotenv
```

### CORS Configuration

El proyecto ya tiene CORS configurado para desarrollo. En producción, ajusta `CORS_ALLOWED_ORIGINS` en `backend/settings.py`.

---

## 🎯 Uso

### Opción 1: Ejecutar Servidores por Separado

**Terminal 1 - Backend (Django):**

```bash
cd gestor_proyectos
source venv/bin/activate
python manage.py runserver
# API disponible en: http://localhost:8000
# Admin disponible en: http://localhost:8000/admin
```

**Terminal 2 - Frontend (Angular):**

```bash
cd gestor_proyectos/frontend
npm start
# Aplicación disponible en: http://localhost:4200
```

### Opción 2: Usar Script de Inicio

```bash
chmod +x start_servers.sh
./start_servers.sh
```

### Opción 3: Usar VS Code Tasks

En VS Code, puedes usar las tasks preconfiguradas:
- `Start Angular Dev Server`
- `Django Server`

---

## 📁 Estructura del Proyecto

```
gestor_proyectos/
├── backend/                 # Configuración principal de Django
│   ├── settings.py         # Configuración de Django
│   ├── urls.py             # URLs principales
│   ├── asgi.py             # ASGI para deployment
│   └── wsgi.py             # WSGI para deployment
│
├── core/                    # App principal de Django
│   ├── models.py           # Modelos de BD (Usuario, Proyecto, Tarea, Estado)
│   ├── views.py            # Vistas/ViewSets de API
│   ├── serializers.py      # Serializadores DRF
│   ├── admin.py            # Configuración admin
│   └── migrations/         # Migraciones de BD
│
├── frontend/               # Aplicación Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── app.ts              # Componente raíz
│   │   │   ├── app.routes.ts       # Rutas de la app
│   │   │   ├── pages/              # Componentes de páginas
│   │   │   └── services/           # Servicios Angular
│   │   │       ├── proyecto.ts     # Servicio de proyectos
│   │   │       ├── tarea.ts        # Servicio de tareas
│   │   │       ├── usuario.ts      # Servicio de usuarios
│   │   │       └── estado.ts       # Servicio de estados
│   │   ├── main.ts         # Punto de entrada
│   │   └── styles.css      # Estilos globales
│   ├── angular.json        # Configuración de Angular CLI
│   └── package.json        # Dependencias npm
│
├── manage.py               # Herramienta de Django
├── requirements.txt        # Dependencias Python
├── .env.example            # Ejemplo de variables de entorno
├── .gitignore              # Archivos ignorados en Git
├── start_servers.sh        # Script para iniciar ambos servidores
└── README.md               # Este archivo
```

---

## 🔗 API Endpoints

### Base URL
```
http://localhost:8000/api/
```

### Modelos Disponibles

El proyecto usa Django REST Framework, los endpoints generados automáticamente son:

| Modelo | Endpoints |
|--------|-----------|
| **Usuario** | `/usuarios/` |
| **Proyecto** | `/proyectos/` |
| **Tarea** | `/tareas/` |
| **Estado** | `/estados/` |

### Ejemplos de Requests

```bash
# Obtener todos los usuarios
curl http://localhost:8000/api/usuarios/

# Crear un proyecto
curl -X POST http://localhost:8000/api/proyectos/ \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Mi Proyecto",
    "descripcion": "Descripción del proyecto",
    "fecha_inicio": "2026-04-16",
    "fecha_fin": "2026-06-01",
    "creado_por": 1
  }'

# Obtener detalle de una tarea
curl http://localhost:8000/api/tareas/1/

# Actualizar estado de una tarea
curl -X PATCH http://localhost:8000/api/tareas/1/ \
  -H "Content-Type: application/json" \
  -d '{"estado": 2}'
```

---

## 🛠️ Desarrollo

### Ejecutar Migraciones Nuevas

```bash
source venv/bin/activate

# Crear la migración
python manage.py makemigrations

# Aplicar la migración
python manage.py migrate
```

### Crear Datos de Prueba

El proyecto incluye un archivo `seed_data.py` para poblar la BD con datos de ejemplo:

```bash
python seed_data.py
```

### Acceder a Django Admin

1. Navega a `http://localhost:8000/admin`
2. Usa las credenciales del superusuario creado

### Tests

```bash
# Ejecutar tests de Django
python manage.py test

# Ejecutar tests de Angular
cd frontend
npm test
```

---

## 📱 Modelos de Datos

### Usuario
```python
- nombre: CharField
- email: EmailField (único)
- password: CharField
- rol: CharField
- fecha_creacion: DateTimeField (auto)
```

### Proyecto
```python
- nombre: CharField
- descripcion: TextField
- fecha_inicio: DateField
- fecha_fin: DateField
- creado_por: ForeignKey(Usuario)
```

### Tarea
```python
- titulo: CharField
- descripcion: TextField
- fecha_creacion: DateTimeField (auto)
- fecha_vencimiento: DateField
- proyecto: ForeignKey(Proyecto)
- usuario_asignado: ForeignKey(Usuario)
- estado: ForeignKey(Estado)
```

### Estado
```python
- nombre: CharField
```

---

## 🌐 Deployment (Producción)

### Backend - Heroku/Railway/PythonAnywhere

1. Actualiza `settings.py`:
```python
DEBUG = False
ALLOWED_HOSTS = ['tu-dominio.com', '*.herokuapp.com']
SECRET_KEY = os.getenv('SECRET_KEY')  # Usa variables de entorno
```

2. Añade `gunicorn` a requirements.txt:
```bash
pip install gunicorn
pip freeze > requirements.txt
```

3. Crea `Procfile`:
```
web: gunicorn backend.wsgi
release: python manage.py migrate
```

### Frontend - Vercel/Netlify

1. Build para producción:
```bash
cd frontend
npm run build
```

2. Deploya la carpeta `dist/frontend` en Vercel/Netlify

### Variables de Entorno en Producción

Asegúrate de establecer en tu plataforma de hosting:
- `SECRET_KEY`: Una clave segura generada
- `DATABASE_*`: Credenciales de BD en producción
- `DEBUG`: False
- `ALLOWED_HOSTS`: Dominios permitidos

---

## 🐛 Troubleshooting

### Error: "psycopg2 no module named 'psycopg2'"

```bash
source venv/bin/activate
pip install psycopg2-binary
```

### Error: "Conexión rechazada" a PostgreSQL

1. Verifica que PostgreSQL está corriendo:
```bash
# macOS
brew services list | grep postgresql

# Linux
sudo systemctl status postgresql
```

2. Verifica las credenciales en `.env`

3. Conecta manualmente a PostgreSQL:
```bash
psql -U gestor_user -d gestor_db -h localhost
```

### Error: "No such table" después de migraciones

```bash
python manage.py migrate --verbosity=2
python manage.py migrate core
```

### CORS Error en Frontend

Verifica que `CORS_ALLOWED_ORIGINS` en `settings.py` incluya `http://localhost:4200` (o tu URL de frontend)

### Puerto 8000 o 4200 ya en uso

```bash
# Matar procesos en puerto 8000 (macOS/Linux)
lsof -ti:8000 | xargs kill -9
lsof -ti:4200 | xargs kill -9

# O usa puertos diferentes:
python manage.py runserver 8001
cd frontend && ng serve --port 4201
```

### Errores de permisos en venv

```bash
chmod +x venv/bin/activate
source venv/bin/activate
```

---

## 📚 Documentación Adicional

- [Django Docs](https://docs.djangoproject.com/en/6.0/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [Angular Docs](https://angular.io/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

---

## 📝 Licencia

Este proyecto está bajo licencia [MIT](LICENSE).

---

## 👨‍💻 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## ❓ Soporte

Si tienes preguntas o encuentras problemas, por favor abre un issue en el repositorio.

---

**Última actualización**: 16 de Abril de 2026
