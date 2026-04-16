import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class EstadoService {

  private apiUrl = 'http://127.0.0.1:8000/api/estados/';

  constructor(private http: HttpClient) {}

  getEstados(): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });
    
    return this.http.get<any[]>(this.apiUrl, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al obtener estados:', error);
        return throwError(() => error);
      })
    );
  }

  crearEstado(nombre: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.post<any>(this.apiUrl, { nombre }, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al crear estado:', error);
        return throwError(() => error);
      })
    );
  }

  eliminarEstado(id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    return this.http.delete<any>(`${this.apiUrl}${id}/`, { 
      headers,
      withCredentials: false 
    }).pipe(
      catchError(error => {
        console.error('❌ Error al eliminar estado:', error);
        return throwError(() => error);
      })
    );
  }
}
