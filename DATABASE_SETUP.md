# 🗄️ Guía de Configuración de Base de Datos

Esta guía explica cómo configurar PostgreSQL para el proyecto del Sistema de Gestión de Proyectos.

## 📋 Índice

1. [Requisitos](#requisitos)
2. [Instalación PostgreSQL](#instalación-postgresql)
3. [Crear Base de Datos](#crear-base-de-datos)
4. [Configurar Django](#configurar-django)
5. [Verificación](#verificación)
6. [Backup y Restore](#backup-y-restore)
7. [Troubleshooting](#troubleshooting)

---

## 🔧 Requisitos

- PostgreSQL 12 o superior
- `psycopg2-binary` (Python adapter para PostgreSQL)
- Django 6.0+

---

## ⬇️ Instalación PostgreSQL

### macOS con Homebrew

```bash
# Actualizar Homebrew
brew update

# Instalar PostgreSQL
brew install postgresql@15

# Iniciar el servicio
brew services start postgresql@15

# Verificar que está corriendo
brew services list | grep postgresql

# Acceder a PostgreSQL
psql postgres
```

Para detener el servicio:
```bash
brew services stop postgresql@15
```

### Ubuntu/Debian Linux

```bash
# Actualizar repositorios
sudo apt-get update

# Instalar PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Verificar que está corriendo
sudo systemctl status postgresql

# Iniciar si no está activo
sudo systemctl start postgresql
```

### Windows

1. Descarga el instalador desde https://www.postgresql.org/download/windows/
2. Ejecuta el instalador
3. Sigue los pasos de instalación (recuerda la contraseña de `postgres`)
4. PostgreSQL se iniciará automáticamente como servicio

---

## 🗂️ Crear Base de Datos

### Opción 1: Desde Terminal (Recomendado)

```bash
# Acceder a PostgreSQL como usuario postgres
psql postgres

# O si necesitas especificar host:
psql -U postgres -h localhost
```

Una vez dentro de la terminal psql, ejecuta:

```sql
-- Crear usuario
CREATE USER gestor_user WITH PASSWORD 'tu_password_segura_123';

-- Crear base de datos
CREATE DATABASE gestor_db OWNER gestor_user;

-- Configurar encoding y timezone
ALTER ROLE gestor_user SET client_encoding TO 'utf8';
ALTER ROLE gestor_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE gestor_user SET default_transaction_deferrable TO on;
ALTER ROLE gestor_user SET timezone TO 'UTC';

-- Dar todos los permisos
GRANT ALL PRIVILEGES ON DATABASE gestor_db TO gestor_user;

-- Salir
\q
```

### Opción 2: Usando Script

Crea un archivo `create_db.sql`:

```sql
CREATE USER gestor_user WITH PASSWORD 'tu_password_segura_123';
CREATE DATABASE gestor_db OWNER gestor_user;
ALTER ROLE gestor_user SET client_encoding TO 'utf8';
ALTER ROLE gestor_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE gestor_user SET default_transaction_deferrable TO on;
ALTER ROLE gestor_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE gestor_db TO gestor_user;
```

Ejecuta:

```bash
psql -U postgres -f create_db.sql
```

### Opción 3: Usando pgAdmin (GUI)

1. Abre pgAdmin desde el menú de aplicaciones
2. Clic derecho en "Servers" → "Create" → "Server"
3. Obtén los parámetros de conexión
4. En "Databases", clic derecho → "Create" → "Database"
5. Nombre: `gestor_db`
6. Propietario: `gestor_user`
7. Click en "Create"

---

## ⚙️ Configurar Django

### 1. Instalar dependencia de PostgreSQL

```bash
# Activar virtual environment
source venv/bin/activate

# Instalar psycopg2
pip install psycopg2-binary

# Actualizar requirements.txt
pip freeze > requirements.txt
```

### 2. Configurar variables de entorno

Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:

```
DEBUG=True
SECRET_KEY=django-insecure-0fs$kcs0$twr2-n=g%5&3()$d7kq7)j04g+a7jlqwqr4e7xa6%

DATABASE_ENGINE=django.db.backends.postgresql
DATABASE_NAME=gestor_db
DATABASE_USER=gestor_user
DATABASE_PASSWORD=tu_password_segura_123
DATABASE_HOST=localhost
DATABASE_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:4200
```

### 3. Actualizar settings.py

Modifica `backend/settings.py` para usar variables de entorno:

```python
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

# ... resto del código ...

DATABASES = {
    'default': {
        'ENGINE': os.getenv('DATABASE_ENGINE', 'django.db.backends.postgresql'),
        'NAME': os.getenv('DATABASE_NAME', 'gestor_db'),
        'USER': os.getenv('DATABASE_USER', 'gestor_user'),
        'PASSWORD': os.getenv('DATABASE_PASSWORD', ''),
        'HOST': os.getenv('DATABASE_HOST', 'localhost'),
        'PORT': os.getenv('DATABASE_PORT', '5432'),
    }
}

DEBUG = os.getenv('DEBUG', 'False') == 'True'
SECRET_KEY = os.getenv('SECRET_KEY')
```

Instala `python-dotenv`:

```bash
pip install python-dotenv
```

### 4. Aplicar Migraciones

```bash
# Activar venv si no lo está
source venv/bin/activate

# Crear migraciones
python manage.py makemigrations

# Aplicar migraciones
python manage.py migrate

# Verificar que todo está OK
python manage.py migrate --verbosity=2
```

---

## ✅ Verificación

### Verificar conexión desde Python

```bash
source venv/bin/activate
python manage.py shell
```

Dentro de la shell de Django:

```python
from django.db import connection
print(connection.vendor)  # Debería mostrar: postgresql

# O conecta directamente
from core.models import Usuario, Proyecto, Tarea, Estado
print("Conexión OK")
```

### Verificar desde psql

```bash
# Conectar como usuario gestor_user
psql -U gestor_user -d gestor_db -h localhost

# Dentro de psql:
\dt                    # Listar tablas
\d core_usuario        # Ver estructu's tabla Usuario
SELECT * FROM core_usuario;  # Ver datos
\q                     # Salir
```

### Verificar desde Django Admin

```bash
source venv/bin/activate

# Crear superusuario
python manage.py createsuperuser

# Iniciar servidor
python manage.py runserver

# Ir a http://localhost:8000/admin
# Usa las credenciales creadas
```

---

## 💾 Backup y Restore

### Hacer Backup

```bash
# Backup completo de la base de datos
pg_dump -U gestor_user -h localhost -d gestor_db > gestor_db_backup.sql

# Backup binario (más rápido para bases de datos grandes)
pg_dump -U gestor_user -h localhost -d gestor_db -F c > gestor_db_backup.dump
```

Se creará un archivo `gestor_db_backup.sql` con todos los datos.

### Restaurar Backup

```bash
# Desde archivo .sql
psql -U gestor_user -h localhost -d gestor_db < gestor_db_backup.sql

# Desde archivo .dump
pg_restore -U gestor_user -h localhost -d gestor_db gestor_db_backup.dump
```

### Ver Tamaño de Base de Datos

```bash
psql -U gestor_user -h localhost -d gestor_db -c "SELECT pg_size_pretty(pg_database_size(current_database()));"
```

---

## 🐛 Troubleshooting

### Error: "FATAL: role "postgres" does not exist"

En macOS con Homebrew:

```bash
# Crear el usuario por defecto
/usr/local/opt/postgresql@15/bin/initdb /usr/local/var/postgres

# O reiniciar PostgreSQL
brew services restart postgresql@15
```

### Error: "FATAL: Ident authentication failed for user"

PostgreSQL está usando autenticación ident. Modifica `pg_hba.conf`:

```bash
# Localizar el archivo (macOS)
find /usr/local/var/postgres -name pg_hba.conf

# Abrir con editor
nano /usr/local/var/postgres/pg_hba.conf

# Cambiar 'ident' a 'md5' o 'scram-sha-256':
# Antes: local   all             all                                     ident
# Después: local   all             all                                     md5

# Reiniciar PostgreSQL
brew services restart postgresql@15
```

### Error: "connection refused"

```bash
# Verificar que está corriendo
lsof -i :5432

# Iniciar si no está activo (macOS)
brew services start postgresql@15

# O en Linux
sudo systemctl start postgresql
```

### Error: "database does not exist"

Verifica que creaste la BD:

```bash
psql -U postgres -h localhost -l
```

Si no aparece `gestor_db`, créala siguiendo los pasos en [Crear Base de Datos](#crear-base-de-datos)

### Error: "password authentication failed"

Verifica que la contraseña en `.env` coincide con la que creaste. Cambiar contraseña:

```sql
-- Como usuario postgres
psql postgres

ALTER USER gestor_user WITH PASSWORD 'nueva_password';
\q
```

### Error: "psycopg2.OperationalError: could not translate host name"

Asegúrate de que:
1. `DATABASE_HOST=localhost` es correcto
2. Prueba con `127.0.0.1` en lugar de `localhost`
3. PostgreSQL está escuchando en el puerto correcto (5432 por defecto)

### Ver logs de PostgreSQL

```bash
# macOS
tail -f /usr/local/var/log/postgres.log

# Linux
sudo tail -f /var/log/postgresql/postgresql.log
```

---

## 🔒 Seguridad - Cambiar Contraseña en Producción

**IMPORTANTE**: Nunca uses la contraseña de producción en el código.

1. Genera una contraseña segura
2. Almacénala en variables de entorno del servidor
3. Usa un gestor de secretos (AWS Secrets Manager, GitLab CI/CD Secrets, etc.)

```bash
# Generar contraseña segura
openssl rand -base64 32
```

---

## 📚 Recursos Adicionales

- [PostgreSQL Official Docs](https://www.postgresql.org/docs/)
- [psycopg2 Documentation](https://www.psycopg.org/docs/)
- [Django Database Configuration](https://docs.djangoproject.com/en/6.0/ref/settings/#databases)

---

**Última actualización**: 16 de Abril de 2026
