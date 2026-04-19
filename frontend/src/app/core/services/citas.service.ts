import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export type Servicio =
  | 'defensa_fiscal'
  | 'delitos_fiscales'
  | 'estructuracion'
  | 'seguridad_social'
  | 'litigio_administrativo'
  | 'blindaje_patrimonial'
  | 'litigio_civil'
  | 'familia_patrimonio';
  
export type EstadoCita = 'pendiente' | 'confirmada' | 'cancelada';

export interface Cita {
  ID: string;
  Nombre: string;
  Email: string;
  Telefono: string;
  Servicio: Servicio;
  Mensaje: string;
  FechaHora: string;
  Estado: EstadoCita;
  CreadaEn: string;
}

export interface AgendarPayload {
  nombre: string;
  email: string;
  telefono: string;
  servicio: Servicio;
  mensaje: string;
  fecha: string;
}

interface ApiResponse<T> {
  ok: boolean;
  data: T;
  error?: string;
}

@Injectable({ providedIn: 'root' })
export class CitasService {
  private http = inject(HttpClient);
  private base = '/api/citas';

  agendar(payload: AgendarPayload): Observable<{ ID: string }> {
    return this.http
      .post<ApiResponse<{ ID: string }>>(this.base, payload)
      .pipe(map(r => r.data));
  }

  listar(): Observable<Cita[]> {
    return this.http
      .get<ApiResponse<Cita[]>>(this.base)
      .pipe(map(r => r.data ?? []));
  }

  cambiarEstado(id: string, estado: EstadoCita): Observable<void> {
    return this.http
      .patch<ApiResponse<void>>(`${this.base}/${id}/estado`, { estado })
      .pipe(map(() => void 0));
  }
}