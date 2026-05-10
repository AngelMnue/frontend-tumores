import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // 1. REEMPLAZA ESTO con tu URL final de Render para el backend
  private readonly URL_PROD = 'https://backend-tumores-2.onrender.com';
  private readonly URL_LOCAL = 'http://localhost:5000';

  private get baseUrl(): string {
    return window.location.hostname === 'localhost' ? this.URL_LOCAL : this.URL_PROD;
  }

  constructor(private http: HttpClient) { }

  clasificarImagen(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<any>(`${this.baseUrl}/api/clasificar`, formData);
  }

  getStaticUrl(): string {
    return this.baseUrl;
  }
}