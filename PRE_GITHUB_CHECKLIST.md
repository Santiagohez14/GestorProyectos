# ✅ Pre-GitHub Checklist

Revisa esto antes de subir el proyecto a GitHub.

## 📋 Documentación

- [x] README.md - Documentación completa
- [x] QUICKSTART.md - Instalación rápida
- [x] DATABASE_SETUP.md - Configuración de BD
- [x] CONTRIBUTING.md - Guía para contribuidores
- [ ] Actualizar `README.md` con URL real del repo
- [ ] Actualizar badges en `README.md` si quieres (build status, etc.)

## 🔧 Configuración

- [x] requirements.txt - Dependencias Python exactas
- [x] .env.example - Variables de entorno
- [x] .gitignore - Archivos a ignorar
- [ ] Revisar .gitignore: ¿hay archivos que falta ignorar en tu setup?
- [ ] Cambiar SECRET_KEY en settings.py si es necesario
- [ ] Asegurar que DEBUG=False en producción

## 📁 Proyecto

- [ ] Git inicializado: `git init`
- [ ] Primer commit: `git add . && git commit -m "Initial commit"`
- [ ] Rama main: `git branch -M main`
- [ ] Remoto añadido: `git remote add origin <url>`
- [ ] Push inicial: `git push -u origin main`

## 🔒 Seguridad

- [x] No hay credenciales en el código
- [x] No hay secrets en .env (existe .env.example)
- [x] .gitignore excluye archivos sensibles
- [ ] Revisar que venv/ está en .gitignore ✅
- [ ] Revisar que node_modules/ está en .gitignore ✅
- [ ] Revisar que .env está en .gitignore ✅

## 🚀 Deployment

- [ ] Crear `Procfile` para Heroku (si lo vas a usar)
- [ ] Crear `requirements.txt` con gunicorn para producción
- [ ] Documentar variables de entorno para producción
- [ ] Cambiar ALLOWED_HOSTS según tu dominio
- [ ] Configurar CORS para tu dominio en producción

## 🤖 GitHub Features (Opcional pero Recomendado)

- [x] Pull Request Template (.github/pull_request_template.md)
- [x] Bug Report Template (.github/ISSUE_TEMPLATE/bug_report.md)
- [x] Feature Request Template (.github/ISSUE_TEMPLATE/feature_request.md)
- [ ] Crear CHANGELOG.md (registrar cambios)
- [ ] Crear CODE_OF_CONDUCT.md (código de conducta)
- [ ] Crear SECURITY.md (política de seguridad)

## 📝 Últimas Revisiones

### Frontend

- [ ] `frontend/package.json` está actualizado
- [ ] `frontend/README.md` es correcto
- [ ] No hay node_modules en Git

### Backend

- [ ] Django version correcta en README
- [ ] Migraciones están en Git
- [ ] models.py está documentado
- [ ] requirements.txt es exacto

### Base de Datos

- [ ] DATABASE_SETUP.md está completo ✅
- [ ] Instrucciones claras para PostgreSQL ✅
- [ ] No hay db.sqlite3 en Git ✅
- [ ] seed_data.py existe (para datos de ejemplo)

## 🔗 Links Importantes

- Crea repo en GitHub: https://github.com/new
- Documentación Django: https://docs.djangoproject.com/en/6.0/
- Documentación Angular: https://angular.io/docs
- GitHub Help: https://docs.github.com

---

## 🎯 After Push to GitHub

Después de hacer `git push`:

1. [ ] Añadir descripción del repo en GitHub
2. [ ] Añadir topics: `django`, `angular`, `project-management`, `rest-api`
3. [ ] Configurar branch protections (Settings → Branches)
4. [ ] Activar GitHub Pages si quieres documentación
5. [ ] Configurar GitHub Actions para CI/CD (builds automáticos)
6. [ ] Añadir badges en README.md

---

**¡Cuando completes esto, tu proyecto estará listo para el mundo!** 🚀
