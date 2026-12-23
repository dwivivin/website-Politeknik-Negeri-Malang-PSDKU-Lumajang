import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { sarpras } from '../models/sarpras.model';
import { environment } from '../../environments/environment';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apiSarpras = `${environment.apiUrl}/sarpras`;
const apiSarprasApproval = `${apiSarpras}/approvalRequest`;
const apiUploads = `${environment.apiUploads}`;

@Injectable({ providedIn: 'root' })
export class sarprasService {
  constructor(private http: HttpClient) {}

  // ---------- publik ----------
  getAllGuest(): Observable<sarpras[]> {
    return this.http.get<sarpras[]>(apiSarpras);
  }

  getBySlugGuest(slug: string): Observable<sarpras> {
    return this.http.get<sarpras>(`${apiSarpras}/slug/${slug}`);
  }

  // ---------- admin ----------
  getAll(): Observable<sarpras[]> {
    return this.http.get<sarpras[]>(apiSarprasApproval);
  }

  search(search: string, category?: string) {
    const params: any = {};
    if (search) params.search = search;
    if (category) params.category = category;
    return this.http.get<sarpras[]>(apiSarprasApproval, { params });
  }

  createApproval(payload: any): Observable<any> {
    return this.http.post<any>(apiApprovalRequest, payload);
  }

  updateApproval(id: number, body: any) {
    return this.http.put(`${apiApprovalRequest}/${id}/update`, body);
  }

  upload(file: File, baseName: string, dirUploads: string) {
    const fd = new FormData();
    fd.append('baseName', baseName);
    fd.append('dirUploads', dirUploads);
    fd.append('file', file);
    return this.http.post<{ url: string; slug?: string }>(apiUploads, fd);
  }

  renameFile(fileUrl: string, baseName: string) {
    return this.http.post<{ url: string; slug: string }>(`${apiUploads}/rename`, null, {
      params: { fileUrl, baseName },
    });
  }

  deleteFile(fileUrl: string) {
    return this.http.post<{ message: string }>(`${apiUploads}/delete`, null, {
      params: { fileUrl },
    });
  }
}
