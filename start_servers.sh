#!/bin/bash

# Script para iniciar Django y Angular

echo "===================================="
echo "Iniciando servidores..."
echo "===================================="

# Terminal 1: Django
echo "🐍 Iniciando Django en puerto 8000..."
cd /Users/santiagohernandezzambrano/gestor_proyectos
source venv/bin/activate
python manage.py runserver &
DJANGO_PID=$!

# Terminal 2: Angular
echo "🔄 Iniciando Angular en puerto 4200..."
cd /Users/santiagohernandezzambrano/gestor_proyectos/frontend
npm start &
ANGULAR_PID=$!

echo ""
echo "===================================="
echo "✅ Servidores iniciados:"
echo "   Django PID: $DJANGO_PID"
echo "   Angular PID: $ANGULAR_PID"
echo ""
echo "URL: http://localhost:4200"
echo "===================================="

# Mantener los procesos en ejecución
wait
