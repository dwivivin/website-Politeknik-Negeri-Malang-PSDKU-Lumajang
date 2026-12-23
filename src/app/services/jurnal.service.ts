import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Jurnal } from '../models/jurnal.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class JurnalService {
  private apiUrl = `${environment.apiUrl}/jurnal`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Jurnal[]> {
    return this.http.get<Jurnal[]>(this.apiUrl);
  }

  getById(id: number): Observable<Jurnal> {
    return this.http.get<Jurnal>(`${this.apiUrl}/${id}`);
  }

  getBySlug(slug: string): Observable<Jurnal> {
    return this.http.get<Jurnal>(`${this.apiUrl}/slug/${slug}`);
  }

  create(jurnal: Jurnal): Observable<Jurnal> {
    return this.http.post<Jurnal>(this.apiUrl, jurnal);
  }

  update(id: number, jurnal: Jurnal): Observable<Jurnal> {
    return this.http.put<Jurnal>(`${this.apiUrl}/${id}`, jurnal);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  upload(file: File, baseName: string, dirUploads: string) {
    const fd = new FormData();
    fd.append('baseName', baseName);
    fd.append('dirUploads', dirUploads);
    fd.append('file', file);
    return this.http.post<{ url: string; slug?: string }>(`${environment.apiBase}/api/uploads`, fd);
  }

  renameFile(fileUrl: string, baseName: string) {
    const params = { fileUrl, baseName };
    return this.http.post<{ url: string; slug: string }>(`${environment.apiBase}/api/uploads/rename`, null, { params });
  }

  deleteFile(fileUrl: string) {
    return this.http.post<{ message: string }>(`${environment.apiBase}/api/uploads/delete`, null, {
      params: { fileUrl },
    });
  }
}
