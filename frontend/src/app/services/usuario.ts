import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private apiUrl = 'http://127.0.0.1:8000/api/usuarios/';

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });
    
    return this.http.get<any[]>(this.apiUrl, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al obtener usuarios:', error);
        return throwError(() => error);
      })
    );
  }

  crearUsuario(data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.post<any>(this.apiUrl, data, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al crear usuario:', error);
        return throwError(() => error);
      })
    );
  }

  obtenerUsuario(id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.get<any>(`${this.apiUrl}${id}/`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al obtener usuario:', error);
        return throwError(() => error);
      })
    );
  }

  eliminarUsuario(id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.delete<any>(`${this.apiUrl}${id}/`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al eliminar usuario:', error);
        return throwError(() => error);
      })
    );
  }
}
