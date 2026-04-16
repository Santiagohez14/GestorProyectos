import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { ProyectoService } from '../../services/proyecto';
import { UsuarioService } from '../../services/usuario';
import { TareaService } from '../../services/tarea';
import { EstadoService } from '../../services/estado';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './proyectos.html',
  styleUrls: ['./proyectos.css']
})
export class ProyectosComponent implements OnInit, OnDestroy {

  // Proyectos
  proyectos: any[] = [];
  loading = true;
  error: string | null = null;

  // Estados
  mostrarFormularioCrear = false;
  mostrarModuloIntegrantes = false;
  proyectoSeleccionado: any = null;

  // Formulario crear proyecto
  nuevoProyecto = {
    nombre: '',
    descripcion: '',
    fecha_inicio: '',
    fecha_fin: '',
    creado_por: null
  };

  // Formulario agregar integrante
  nuevoIntegrante = {
    nombre: '',
    email: '',
    rol: 'miembro'
  };

  usuarios: any[] = [];
  estados: any[] = [];
  tareasPorProyecto: any = {};

  private destroy$ = new Subject<void>();

  // Módulo gestión de estados
  mostrarGestionEstados = false;
  nuevoEstadoNombre = '';

  // Edición
  proyectoEnEdicion: any = null;
  tareaEnEdicion: any = null;
  usuarioEnEdicion: any = null;

  // Cambio de estado de tarea
  tareaParaCambiarEstado: any = null;
  nuevoEstadoSeleccionado: number | null = null;

  constructor(
    private proyectoService: ProyectoService,
    private usuarioService: UsuarioService,
    private tareaService: TareaService,
    private estadoService: EstadoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    console.log('🚀 ProyectosComponent inicializado');
    // Inicializar el objeto de tareas como objeto vacío
    this.tareasPorProyecto = {};
    this.cargarEstados();
    this.cargarUsuarios();
    this.cargarProyectos();
  }

  cargarProyectos() {
    console.log('📥 Iniciando carga de proyectos...');
    this.loading = true;
    this.error = null;
    
    this.proyectoService.getProyectos()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          console.log('✅ Proyectos cargados exitosamente:', data);
          this.proyectos = Array.isArray(data) ? data : [data];
          this.loading = false;
          this.error = null;
          this.cdr.markForCheck();
          
          // Cargar tareas para cada proyecto
          this.proyectos.forEach(proyecto => {
            this.cargarTareasPorProyecto(proyecto.id);
          });
        },
        error: (error: any) => {
          console.error('❌ Error al cargar proyectos');
          console.error('Código HTTP:', error.status);
          
          let mensajeError = 'Error al cargar proyectos';
          if (error.status === 0) {
            mensajeError = 'Error de conexión: No se puede conectar al servidor';
          } else if (error.status === 404) {
            mensajeError = 'Error 404: Ruta no encontrada';
          } else if (error.status === 500) {
            mensajeError = 'Error 500: Error interno del servidor';
          }
          
          this.error = `${mensajeError} (${error.status})`;
          this.loading = false;
          this.cdr.markForCheck();
        }
      });
  }

  cargarUsuarios() {
    console.log('📥 Cargando usuarios...');
    this.usuarioService.getUsuarios()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          console.log('✅ Usuarios cargados:', data);
          this.usuarios = Array.isArray(data) ? data : [];
          this.cdr.markForCheck();
        },
        error: (error: any) => {
          console.error('❌ Error al cargar usuarios:', error);
        }
      });
  }

  cargarEstados() {
    console.log('📥 Cargando estados...');
    this.estadoService.getEstados()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          console.log('✅ Estados cargados:', data);
          this.estados = Array.isArray(data) ? data : [];
          this.cdr.markForCheck();
        },
        error: (error: any) => {
          console.error('❌ Error al cargar estados:', error);
        }
      });
  }

  cargarTareasPorProyecto(proyectoId: number) {
    console.log(`📥 Cargando tareas del proyecto ${proyectoId}...`);
    this.tareaService.getTareasPorProyecto(proyectoId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          console.log(`✅ Tareas del proyecto ${proyectoId}:`, data);
          // Asegurarse de limpiar y luego asignar
          this.tareasPorProyecto[proyectoId] = [];
          const tareas = Array.isArray(data) ? data : [];
          // Eliminar duplicados por ID
          const tareasUnicas = tareas.filter((tarea, index, self) =>
            index === self.findIndex((t) => t.id === tarea.id)
          );
          this.tareasPorProyecto[proyectoId] = tareasUnicas;
          this.cdr.markForCheck();
          console.log(`✅ ${tareasUnicas.length} tareas únicas cargadas para proyecto ${proyectoId}`);
        },
        error: (error: any) => {
          console.error(`❌ Error al cargar tareas del proyecto ${proyectoId}:`, error);
          this.tareasPorProyecto[proyectoId] = [];
        }
      });
  }

  toggleFormularioCrear() {
    this.mostrarFormularioCrear = !this.mostrarFormularioCrear;
    if (!this.mostrarFormularioCrear) {
      this.resetearFormularioProyecto();
    }
  }

  crearProyecto() {
    if (!this.nuevoProyecto.nombre || !this.nuevoProyecto.descripcion) {
      alert('Por favor completa todos los campos');
      return;
    }

    // Si no hay usuario seleccionado, usar el primero
    const creado_por = this.nuevoProyecto.creado_por || (this.usuarios[0]?.id);
    
    const data = {
      ...this.nuevoProyecto,
      creado_por
    };

    console.log('📤 Creando proyecto:', data);

    this.proyectoService.crearProyecto(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Proyecto creado exitosamente:', response);
          this.proyectos.push(response);
          this.cdr.markForCheck();
          this.resetearFormularioProyecto();
          this.mostrarFormularioCrear = false;
          this.tareasPorProyecto[response.id] = [];
        },
        error: (error: any) => {
          console.error('❌ Error al crear proyecto:', error);
          alert(`Error al crear proyecto: ${error.status}`);
        }
      });
  }

  resetearFormularioProyecto() {
    this.nuevoProyecto = {
      nombre: '',
      descripcion: '',
      fecha_inicio: '',
      fecha_fin: '',
      creado_por: null
    };
  }

  toggleModuloIntegrantes() {
    this.mostrarModuloIntegrantes = !this.mostrarModuloIntegrantes;
    if (!this.mostrarModuloIntegrantes) {
      this.resetearFormularioIntegrante();
    }
  }

  agregarIntegrante() {
    if (!this.nuevoIntegrante.nombre || !this.nuevoIntegrante.email) {
      alert('Por favor completa todos los campos');
      return;
    }

    console.log('📤 Agregando usuario:', this.nuevoIntegrante);

    this.usuarioService.crearUsuario(this.nuevoIntegrante)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Usuario creado exitosamente:', response);
          this.usuarios.push(response);
          this.cdr.markForCheck();
          this.resetearFormularioIntegrante();
          this.mostrarModuloIntegrantes = false;
          alert('Integrante agregado exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al crear usuario:', error);
          alert(`Error al agregar integrante: ${error.status}`);
        }
      });
  }

  resetearFormularioIntegrante() {
    this.nuevoIntegrante = {
      nombre: '',
      email: '',
      rol: 'miembro'
    };
  }

  verDetalleProyecto(proyecto: any) {
    console.log('👁️ Viendo detalle del proyecto:', proyecto);
    this.proyectoSeleccionado = proyecto;
  }

  regresarAListado() {
    this.proyectoSeleccionado = null;
  }

  obtenerTareasDelProyecto(proyectoId: number): any[] {
    return this.tareasPorProyecto[proyectoId] || [];
  }

  obtenerTareasPorEstado(proyectoId: number, estadoId: number): any[] {
    const tareas = this.obtenerTareasDelProyecto(proyectoId);
    return tareas.filter((tarea: any) => tarea.estado === estadoId);
  }

  cambiarEstadoTarea(tarea: any, evento?: any) {
    let nuevoEstadoId: number;
    
    if (typeof evento === 'number') {
      nuevoEstadoId = evento;
    } else if (evento && evento.target) {
      nuevoEstadoId = parseInt(evento.target.value, 10);
    } else {
      return;
    }

    console.log(`📝 Cambiando estado de tarea ${tarea.id} a ${nuevoEstadoId}`);
    
    // Actualizar inmediatamente en el arreglo local
    const indice = this.tareasPorProyecto[tarea.proyecto].findIndex((t: any) => t.id === tarea.id);
    if (indice !== -1) {
      // Hacer el cambio local inmediatamente
      this.tareasPorProyecto[tarea.proyecto][indice].estado = nuevoEstadoId;
    }
    
    const tareaActualizada = {
      ...tarea,
      estado: nuevoEstadoId
    };

    this.tareaService.actualizarTarea(tarea.id, tareaActualizada)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Tarea actualizada en servidor:', response);
          // Actualizar con la respuesta del servidor
          if (indice !== -1) {
            this.tareasPorProyecto[tarea.proyecto][indice] = response;
          }
        },
        error: (error: any) => {
          console.error('❌ Error al actualizar tarea:', error);
          // Revertir el cambio si falla
          if (indice !== -1) {
            this.tareasPorProyecto[tarea.proyecto][indice].estado = tarea.estado;
          }
          alert(`Error al cambiar estado: ${error.status}`);
        }
      });
  }

  obtenerNombreEstado(estadoId: number): string {
    const estado = this.estados.find((e: any) => e.id === estadoId);
    return estado ? estado.nombre : 'Desconocido';
  }

  obtenerNombreUsuario(usuarioId: number): string {
    const usuario = this.usuarios.find((u: any) => u.id === usuarioId);
    return usuario ? usuario.nombre : 'Desconocido';
  }

  onDrop(event: CdkDragDrop<any>) {
    const tarea = event.item.data;
    const nuevoEstadoId = parseInt(event.container.id.replace('estado-', ''), 10);
    
    console.log(`🎯 Tarea ${tarea.id} (estado actual: ${tarea.estado}) → nuevo estado: ${nuevoEstadoId}`);
    
    // Si es el mismo estado, no hacer nada
    if (tarea.estado === nuevoEstadoId) {
      console.log('ℹ️ Mismo estado, cancelando');
      return;
    }

    // Enviar el cambio al servidor
    console.log(`📤 Enviando PATCH: { "estado": ${nuevoEstadoId} }`);
    this.tareaService.actualizarTareaParcial(tarea.id, { estado: nuevoEstadoId })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Servidor respondió:', response);
          // Recargar las tareas del proyecto para sincronizar
          console.log('🔄 Recargando tareas del proyecto...');
          this.cargarTareasPorProyecto(tarea.proyecto);
        },
        error: (error: any) => {
          console.error('❌ Error al actualizar tarea:', error);
          console.error('Error details:', error.error, error.status);
          alert(`Error al mover tarea: ${error.status}`);
          // Recargar para revertir cualquier cambio local
          this.cargarTareasPorProyecto(tarea.proyecto);
        }
      });
  }

  // ELIMINACIÓN DE PROYECTOS
  eliminarProyecto(proyectoId: number, nombreProyecto: string) {
    if (!confirm(`¿Estás seguro de que deseas eliminar el proyecto "${nombreProyecto}"?`)) {
      return;
    }

    console.log(`🗑️ Eliminando proyecto ${proyectoId}`);

    this.proyectoService.eliminarProyecto(proyectoId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log('✅ Proyecto eliminado exitosamente');
          this.proyectos = this.proyectos.filter((p: any) => p.id !== proyectoId);
          delete this.tareasPorProyecto[proyectoId];
          this.cdr.markForCheck();
          alert('Proyecto eliminado exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al eliminar proyecto:', error);
          alert(`Error al eliminar proyecto: ${error.status}`);
        }
      });
  }

  // ELIMINACIÓN DE TAREAS
  eliminarTarea(tareaId: number, nombreTarea: string, proyectoId: number) {
    if (!confirm(`¿Estás seguro de que deseas eliminar la tarea "${nombreTarea}"?`)) {
      return;
    }

    console.log(`🗑️ Eliminando tarea ${tareaId}`);
    this.cdr.detectChanges();

    this.tareaService.eliminarTarea(tareaId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log('✅ Tarea eliminada exitosamente');
          this.tareasPorProyecto[proyectoId] = this.tareasPorProyecto[proyectoId].filter(
            (t: any) => t.id !== tareaId
          );
          this.cdr.markForCheck();
          alert('Tarea eliminada exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al eliminar tarea:', error);
          alert(`Error al eliminar tarea: ${error.status}`);
        }
      });
  }

  // ELIMINACIÓN DE USUARIOS
  eliminarUsuario(usuarioId: number, nombreUsuario: string) {
    if (!confirm(`¿Estás seguro de que deseas eliminar a "${nombreUsuario}"?`)) {
      return;
    }

    console.log(`🗑️ Eliminando usuario ${usuarioId}`);

    this.usuarioService.eliminarUsuario(usuarioId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log('✅ Usuario eliminado exitosamente');
          this.usuarios = this.usuarios.filter((u: any) => u.id !== usuarioId);
          this.cdr.markForCheck();
          alert('Usuario eliminado exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al eliminar usuario:', error);
          alert(`Error al eliminar usuario: ${error.status}`);
        }
      });
  }

  // GESTIÓN DE ESTADOS
  toggleGestionEstados() {
    this.mostrarGestionEstados = !this.mostrarGestionEstados;
    if (!this.mostrarGestionEstados) {
      this.nuevoEstadoNombre = '';
    }
  }

  agregarEstado() {
    if (!this.nuevoEstadoNombre.trim()) {
      alert('Por favor ingresa un nombre para el estado');
      return;
    }

    console.log(`📝 Creando estado: ${this.nuevoEstadoNombre}`);

    this.estadoService.crearEstado(this.nuevoEstadoNombre)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Estado creado exitosamente:', response);
          this.estados.push(response);
          this.nuevoEstadoNombre = '';
          this.cdr.markForCheck();
          alert('Estado agregado exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al crear estado:', error);
          alert(`Error al crear estado: ${error.status}`);
        }
      });
  }

  eliminarEstado(estadoId: number, nombreEstado: string) {
    if (!confirm(`¿Estás seguro de que deseas eliminar el estado "${nombreEstado}"?`)) {
      return;
    }

    console.log(`🗑️ Eliminando estado ${estadoId}`);

    this.estadoService.eliminarEstado(estadoId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log('✅ Estado eliminado exitosamente');
          this.estados = this.estados.filter((e: any) => e.id !== estadoId);
          // Limpiar tareas de ese estado
          Object.keys(this.tareasPorProyecto).forEach(proyectoId => {
            this.tareasPorProyecto[proyectoId] = this.tareasPorProyecto[proyectoId].filter(
              (t: any) => t.estado !== estadoId
            );
          });
          this.cdr.markForCheck();
          alert('Estado eliminado exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al eliminar estado:', error);
          alert(`Error al eliminar estado: ${error.status}`);
        }
      });
  }

  // EDICIÓN DE PROYECTOS
  editarProyecto(proyecto: any) {
    this.proyectoEnEdicion = { ...proyecto };
  }

  guardarProyecto() {
    if (!this.proyectoEnEdicion.nombre || !this.proyectoEnEdicion.descripcion) {
      alert('Por favor completa todos los campos');
      return;
    }

    console.log('📝 Actualizando proyecto:', this.proyectoEnEdicion);

    this.proyectoService.actualizarProyecto(this.proyectoEnEdicion.id, this.proyectoEnEdicion)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Proyecto actualizado:', response);
          const indice = this.proyectos.findIndex((p: any) => p.id === this.proyectoEnEdicion.id);
          if (indice !== -1) {
            this.proyectos[indice] = response;
          }
          this.proyectoEnEdicion = null;
          this.cdr.markForCheck();
          alert('Proyecto actualizado exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al actualizar proyecto:', error);
          alert(`Error al actualizar: ${error.status}`);
        }
      });
  }

  cancelarEdicion() {
    this.proyectoEnEdicion = null;
    this.tareaEnEdicion = null;
    this.usuarioEnEdicion = null;
  }

  // CAMBIO DE ESTADO DE TAREA
  abrirSelectorEstado(tarea: any) {
    this.tareaParaCambiarEstado = tarea;
    this.nuevoEstadoSeleccionado = tarea.estado;
    this.cdr.detectChanges();
  }

  confirmarCambioEstado() {
    if (!this.tareaParaCambiarEstado || !this.nuevoEstadoSeleccionado) {
      alert('Por favor selecciona un estado válido');
      return;
    }

    if (this.tareaParaCambiarEstado.estado === this.nuevoEstadoSeleccionado) {
      alert('La tarea ya está en ese estado');
      this.cancelarCambioEstado();
      return;
    }

    console.log(`📤 Moviendo tarea ${this.tareaParaCambiarEstado.id} a estado ${this.nuevoEstadoSeleccionado}`);

    this.tareaService.actualizarTareaParcial(this.tareaParaCambiarEstado.id, { 
      estado: this.nuevoEstadoSeleccionado 
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Tarea movida exitosamente:', response);
          
          // Actualizar la tarea en el array local inmediatamente
          const indice = this.tareasPorProyecto[this.tareaParaCambiarEstado.proyecto].findIndex(
            (t: any) => t.id === this.tareaParaCambiarEstado.id
          );
          
          if (indice !== -1) {
            this.tareasPorProyecto[this.tareaParaCambiarEstado.proyecto][indice] = response;
            // Forzar nueva referencia para que Angular detecte el cambio
            this.tareasPorProyecto[this.tareaParaCambiarEstado.proyecto] = 
              [...this.tareasPorProyecto[this.tareaParaCambiarEstado.proyecto]];
          }
          
          this.cdr.markForCheck();
          this.cancelarCambioEstado();
          console.log('✅ Vista actualizada');
        },
        error: (error: any) => {
          console.error('❌ Error al mover tarea:', error);
          alert(`❌ Error al mover tarea: ${error.status}`);
        }
      });
  }

  cancelarCambioEstado() {
    this.tareaParaCambiarEstado = null;
    this.nuevoEstadoSeleccionado = null;
    this.cdr.detectChanges();
  }

  // EDICIÓN DE TAREAS
  editarTarea(tarea: any) {
    this.tareaEnEdicion = { ...tarea };
    this.cdr.detectChanges();
  }

  guardarTarea() {
    if (!this.tareaEnEdicion.titulo || !this.tareaEnEdicion.descripcion) {
      alert('Por favor completa todos los campos');
      return;
    }

    console.log('📝 Actualizando tarea:', this.tareaEnEdicion);

    this.tareaService.actualizarTarea(this.tareaEnEdicion.id, this.tareaEnEdicion)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Tarea actualizada:', response);
          const indice = this.tareasPorProyecto[this.tareaEnEdicion.proyecto].findIndex(
            (t: any) => t.id === this.tareaEnEdicion.id
          );
          if (indice !== -1) {
            this.tareasPorProyecto[this.tareaEnEdicion.proyecto][indice] = response;
          }
          this.tareaEnEdicion = null;
          this.cdr.markForCheck();
          alert('Tarea actualizada exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al actualizar tarea:', error);
          alert(`Error al actualizar: ${error.status}`);
        }
      });
  }

  // EDICIÓN DE USUARIOS
  editarUsuario(usuario: any) {
    this.usuarioEnEdicion = { ...usuario };
  }

  guardarUsuario() {
    if (!this.usuarioEnEdicion.nombre || !this.usuarioEnEdicion.email) {
      alert('Por favor completa todos los campos');
      return;
    }

    console.log('📝 Actualizando usuario:', this.usuarioEnEdicion);

    this.usuarioService.crearUsuario(this.usuarioEnEdicion)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          console.log('✅ Usuario actualizado:', response);
          const indice = this.usuarios.findIndex((u: any) => u.id === this.usuarioEnEdicion.id);
          if (indice !== -1) {
            this.usuarios[indice] = response;
          }
          this.usuarioEnEdicion = null;
          this.cdr.markForCheck();
          alert('Usuario actualizado exitosamente');
        },
        error: (error: any) => {
          console.error('❌ Error al actualizar usuario:', error);
          alert(`Error al actualizar: ${error.status}`);
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
