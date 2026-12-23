import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { berita } from '../models/berita.model';
import { environment } from '../../environments/environment';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apiBeritaApproval = `${environment.apiBeritaApproval}`;
const apiUploads = `${environment.apiUploads}`;
const env = environment;
@Injectable({ providedIn: 'root' })
export class beritaService {
  constructor(private http: HttpClient) {}

  // getallguest
  getAllGuest(): Observable<berita[]> {
    return this.http.get<berita[]>(env.apiBerita);
  }

  getBySlugGuest(slug: string): Observable<berita> {
    return this.http.get<berita>(`${env.apiBerita}/slug/${slug}`);
  }
  // getall
  getAll(): Observable<berita[]> {
    return this.http.get<berita[]>(apiBeritaApproval);
  }

  // create approval request
  createApproval(payload: any): Observable<any> {
    return this.http.post<any>(apiApprovalRequest, payload);
  }

  // update approval request
  updateApproval(id: number, body: any) {
    return this.http.put(`${apiApprovalRequest}/${id}/update`, body);
  }

  // search
  search(search: string, date?: string, category?: String) {
    const params: any = {};
    if (search) params.search = search;
    if (date) params.date = date;
    if (category) params.category = category;
    return this.http.get<berita[]>(apiBeritaApproval, { params });
  }

  // upload file
  upload(file: File, baseName: string, dirUploads: string) {
    const fd = new FormData();
    fd.append('baseName', baseName);
    fd.append('dirUploads', dirUploads);
    fd.append('file', file);

    return this.http.post<{ url: string; slug?: string }>(apiUploads, fd);
  }

  // rename file
  renameFile(fileUrl: string, baseName: string) {
    const params = { fileUrl, baseName };
    return this.http.post<{ url: string; slug: string }>(`${apiUploads}/rename`, null, {
      params,
    });
  }

  // delete file
  deleteFile(fileUrl: string) {
    return this.http.post<{ message: string }>(`${apiUploads}/delete`, null, {
      params: { fileUrl },
    });
  }

  // increment view count
  incrementView(id: number): Observable<{ view: number }> {
    return this.http.post<{ view: number }>(`${env.apiBerita}/${id}/view`, {});
  }
}
