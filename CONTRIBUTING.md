# 🤝 Guía de Contribución

¡Gracias por tu interés en contribuir al Sistema de Gestión de Proyectos! Este documento te guiará sobre cómo contribuir.

## 📋 Tabla de Contenidos

- [Antes de Contribuir](#antes-de-contribuir)
- [Cómo Reportar Bugs](#cómo-reportar-bugs)
- [Cómo Sugerir Mejoras](#cómo-sugerir-mejoras)
- [Tu Primer Pull Request](#tu-primer-pull-request)
- [Guía de Estilo](#guía-de-estilo)

---

## 🔍 Antes de Contribuir

1. **Lee el README**: Familiarízate con la estructura del proyecto
2. **Instala el proyecto localmente**: Sigue los pasos en [INSTALLATION.md](DATABASE_SETUP.md)
3. **Explora el código**: Entiende cómo está organizado
4. **Busca issues existentes**: Quizás alguien ya estée trabajando en lo que quieres hacer

---

## 🐛 Cómo Reportar Bugs

### Antes de crear un reporte:

- Verifica que el bug aún existe en la versión más reciente
- Busca en los issues si alguien ya reportó el bug
- Intenta aislar el problema

### Cómo crear un buen reporte:

1. **Usa un título descriptivo**: En lugar de "Error", usa "Error al crear proyecto con fechas inválidas"
2. **Describe los pasos exactos para reproducir**:
   ```
   1. Cloné el repositorio
   2. Instalé las dependencias
   3. Traté de crear un proyecto con fecha_fin anterior a fecha_inicio
   4. El sistema no validó el error
   ```

3. **Proporciona ejemplos específicos**:
   - Código que causó el bug
   - JSON con datos de prueba
   - Screenshots si es un problema visual

4. **Describe el comportamiento observado vs. esperado**:
   - **Observado**: El proyecto se crea sin validación
   - **Esperado**: El sistema debería mostrar un error de validación

5. **Incluye información del sistema**:
   - OS: macOS 14.2
   - Python: 3.11.5
   - Node: 20.10.0
   - PostgreSQL: 15.2

---

## 💡 Cómo Sugerir Mejoras

1. **Usa un título descriptivo**: "Añadir filtros al listado de proyectos"
2. **Proporciona motivación**: ¿Por qué sería útil?
3. **Lista ejemplos**: Cómo otros proyectos lo implementan
4. **Sé realista**: Considera la complejidad de la implementación

---

## 🚀 Tu Primer Pull Request

### 1. Fork el Repositorio

```bash
# Haz click en "Fork" en GitHub
# Esto crea tu propia copia del repo
```

### 2. Crea una Rama

```bash
cd gestor_proyectos

# Actualiza main
git checkout main
git pull upstream main

# Crea una rama para tu feature
git checkout -b feature/tu-feature-nombre

# Convenciones de nombres:
# feature/descripcion-feature
# fix/descripcion-bug
# docs/descripcion-documentacion
```

### 3. Haz tus Cambios

```bash
# Edita los archivos necesarios
# Asegúrate de que el código funciona localmente
```

### 4. Commit tus Cambios

```bash
# Usa commits descriptivos
git add archivo.py

git commit -m "feat: añadir validación de fechas en proyectos

- Valida que fecha_fin > fecha_inicio
- Muestra error claro al usuario
- Añade test para la validación"
```

**Formato de commit:**
```
<tipo>: <descripción corta>

<descripción detallada si es necesario>

Cierra #123  (si es para cerrar un issue)
```

**Tipos:**
- `feat`: Nueva feature
- `fix`: Bug fix
- `docs`: Cambios en documentación
- `style`: Cambios de formato (sin lógica)
- `refactor`: Refactorización de código
- `test`: Tests nuevos o modificados
- `chore`: Cambios en build, dependencies, etc.

### 5. Push a tu Fork

```bash
git push origin feature/tu-feature-nombre
```

### 6. Abre un Pull Request

1. Ve a GitHub y haz click en "Compare & pull request"
2. Completa la descripción del PR:
   ```markdown
   ## Descripción
   Añade validación de fechas en la creación de proyectos.
   
   ## Motivation
   Los usuarios pueden crear proyectos con dates inválidas.
   
   ## Cambios
   - Validación en serializer
   - Test de la validación
   
   Cierra #456
   ```
3. Click en "Create pull request"

### 7. Respond a Feedback

Revisa los comentarios, realiza cambios si es necesario:

```bash
# Haz cambios a los archivos
git add archivo.py
git commit -m "fix: review feedback - mejorar mensajes de error"
git push origin feature/tu-feature-nombre
```

---

## 📝 Guía de Estilo

### Python (Backend)

1. Usa **Black** para formateo:
   ```bash
   pip install black
   black archivo.py
   ```

2. Sigue **PEP 8**:
   - Variables: `snake_case`
   - Clases: `PascalCase`
   - Constantes: `CONSTANT_CASE`
   - Máx. 79 caracteres por línea

3. Usa type hints:
   ```python
   def crear_proyecto(nombre: str, usuario: Usuario) -> Proyecto:
       """Crea un nuevo proyecto."""
       return Proyecto.objects.create(nombre=nombre, creado_por=usuario)
   ```

4. Docstrings en formato Google:
   ```python
   def procesar_tarea(tarea_id: int) -> dict:
       """Procesa una tarea y retorna su estado.
       
       Args:
           tarea_id: ID de la tarea a procesar
           
       Returns:
           dict con el estado de la tarea
           
       Raises:
           Tarea.DoesNotExist: Si la tarea no existe
       """
   ```

### TypeScript/Angular (Frontend)

1. Usa **Prettier**:
   ```bash
   cd frontend
   npx prettier --write archivo.ts
   ```

2. Convenciones de nombres:
   - Variables: `camelCase`
   - Clases: `PascalCase`
   - Funciones: `camelCase`
   - Constantes: `CONSTANT_CASE`

3. Usa tipos:
   ```typescript
   interface Usuario {
     id: number;
     nombre: string;
     email: string;
   }

   export class ProyectoService {
     getProyectos(): Observable<Proyecto[]> {
       return this.http.get<Proyecto[]>('/api/proyectos/');
     }
   }
   ```

### Tests

- **Backend**: Usa Django TestCase
  ```python
  from django.test import TestCase
  from core.models import Proyecto, Usuario

  class ProyectoTestCase(TestCase):
      def test_crear_proyecto_valido(self):
          usuario = Usuario.objects.create(...)
          proyecto = Proyecto.objects.create(
              nombre="Test",
              creado_por=usuario
          )
          self.assertEqual(proyecto.nombre, "Test")
  ```

- **Frontend**: Usa Jasmine/Karma
  ```typescript
  describe('ProyectoService', () => {
    it('should retrieve all projects', () => {
      service.getProyectos().subscribe(data => {
        expect(data.length).toBe(2);
      });
    });
  });
  ```

---

## ✅ Checklist antes de hacer un PR

- [ ] Mi código sigue la guía de estilo del proyecto
- [ ] He actualizado la documentación si es necesario
- [ ] He añadido tests para nuevas funcionalidades
- [ ] Los tests pasan localmente
- [ ] Mi rama está actualizada con `main`
- [ ] He usado commits descriptivos

---

## 📚 Recursos

- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [How to Write Good Commit Messages](https://chris.beams.io/posts/git-commit/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

¡Gracias por contribuir! 🎉
