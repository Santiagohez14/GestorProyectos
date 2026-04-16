import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProyectoService {

  private apiUrl = 'http://127.0.0.1:8000/api/proyectos/';

  constructor(private http: HttpClient) {}

  getProyectos(): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });
    
    console.log('📧 Solicitud HTTP GET a:', this.apiUrl);
    
    return this.http.get<any[]>(this.apiUrl, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error HTTP en getProyectos:', error);
        console.error('Status:', error.status);
        console.error('Mensaje:', error.message);
        console.error('URL:', error.url);
        console.error('Respuesta completa:', error);
        return throwError(() => error);
      })
    );
  }

  obtenerProyecto(id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });
    
    return this.http.get<any>(`${this.apiUrl}${id}/`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al obtener proyecto:', error);
        return throwError(() => error);
      })
    );
  }

  crearProyecto(data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.post<any>(this.apiUrl, data, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al crear proyecto:', error);
        return throwError(() => error);
      })
    );
  }

  actualizarProyecto(id: number, data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.put<any>(`${this.apiUrl}${id}/`, data, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al actualizar proyecto:', error);
        return throwError(() => error);
      })
    );
  }

  eliminarProyecto(id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.delete<any>(`${this.apiUrl}${id}/`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al eliminar proyecto:', error);
        return throwError(() => error);
      })
    );
  }
}