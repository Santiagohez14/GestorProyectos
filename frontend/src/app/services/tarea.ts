import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TareaService {

  private apiUrl = 'http://127.0.0.1:8000/api/tareas/';

  constructor(private http: HttpClient) {}

  getTareas(): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });
    
    return this.http.get<any[]>(this.apiUrl, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al obtener tareas:', error);
        return throwError(() => error);
      })
    );
  }

  getTareasPorProyecto(proyectoId: number): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.get<any[]>(`${this.apiUrl}?proyecto=${proyectoId}`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al obtener tareas del proyecto:', error);
        return throwError(() => error);
      })
    );
  }

  crearTarea(data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.post<any>(this.apiUrl, data, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al crear tarea:', error);
        return throwError(() => error);
      })
    );
  }

  actualizarTarea(id: number, data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.put<any>(`${this.apiUrl}${id}/`, data, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al actualizar tarea:', error);
        return throwError(() => error);
      })
    );
  }

  actualizarTareaParcial(id: number, data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.patch<any>(`${this.apiUrl}${id}/`, data, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al actualizar tarea (PATCH):', error);
        return throwError(() => error);
      })
    );
  }

  obtenerTarea(id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.get<any>(`${this.apiUrl}${id}/`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al obtener tarea:', error);
        return throwError(() => error);
      })
    );
  }

  eliminarTarea(id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.delete<any>(`${this.apiUrl}${id}/`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al eliminar tarea:', error);
        return throwError(() => error);
      })
    );
  }
}
