# ⚡ Quick Start Guide

Configuración rápida del proyecto en 5 minutos.

## 🚀 Instalación Rápida

### 1. Clonar & Configurar Base de Datos

```bash
git clone <repositorio-url>
cd gestor_proyectos

# Crear BD PostgreSQL (macOS)
brew install postgresql@15
brew services start postgresql@15
psql postgres

# En la terminal psql:
CREATE USER gestor_user WITH PASSWORD 'password123';
CREATE DATABASE gestor_db OWNER gestor_user;
GRANT ALL PRIVILEGES ON DATABASE gestor_db TO gestor_user;
\q
```

### 2. Configurar Backend

```bash
# Crear virtual environment
python3 -m venv venv
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar .env
cp .env.example .env
# Edita .env con tus credenciales de BD

# Aplicar migraciones
python manage.py migrate
```

### 3. Configurar Frontend

```bash
cd frontend
npm install
cd ..
```

### 4. Iniciar Servidores

**Terminal 1:**
```bash
source venv/bin/activate
python manage.py runserver
```

**Terminal 2:**
```bash
cd frontend
npm start
```

Abre: http://localhost:4200

---

## 🔗 URLs Locales

| Servicio | URL |
|----------|-----|
| Frontend | http://localhost:4200 |
| Backend API | http://localhost:8000/api/ |
| Admin | http://localhost:8000/admin |

---

## 📱 API Endpoints

```bash
# Obtener todos los proyectos
curl http://localhost:8000/api/proyectos/

# Crear un proyecto
curl -X POST http://localhost:8000/api/proyectos/ \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Mi Proyecto",
    "descripcion": "Descripción",
    "fecha_inicio": "2026-04-16",
    "fecha_fin": "2026-06-01",
    "creado_por": 1
  }'
```

---

## ✅ Verificación

- [ ] `http://localhost:4200` carga la app
- [ ] `http://localhost:8000/api/proyectos/` devuelve JSON
- [ ] `http://localhost:8000/admin` está disponible
- [ ] No hay errores en la consola (F12)

---

## 🆘 Problemas Comunes

| Problema | Solución |
|----------|----------|
| PostgreSQL rechaza conexión | `brew services start postgresql@15` |
| Puerto 8000 en uso | `python manage.py runserver 8001` |
| Puerto 4200 en uso | `cd frontend && ng serve --port 4201` |
| "No module named..." | `pip install -r requirements.txt` |

---

Para más detalles, ver [README.md](README.md) o [DATABASE_SETUP.md](DATABASE_SETUP.md)
