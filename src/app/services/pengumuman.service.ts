import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { pengumuman } from '../models/pengumuman.model';
import { environment } from '../../environments/environment';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apiPengumumanApproval = `${environment.apiPengumumanApproval}`;
const apiUploads = `${environment.apiUploads}`;

@Injectable({ providedIn: 'root' })
export class pengumumanService {
  constructor(private http: HttpClient) {}

  // getall
  getAll(): Observable<pengumuman[]> {
    return this.http.get<pengumuman[]>(apiPengumumanApproval);
  }

  getAllGuest(): Observable<pengumuman[]> {
    return this.http.get<pengumuman[]>(environment.apiPengumuman);
  }

  getByIdGuest(id: number): Observable<pengumuman> {
    return this.http.get<pengumuman>(`${environment.apiPengumuman}/${id}`);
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

  search(search: string, date?: string, category?: string) {
    const params: any = {};
    if (search) params.search = search;
    if (date) params.date = date;
    if (category) params.category = category;
    return this.http.get<pengumuman[]>(apiPengumumanApproval, {
      params,
    });
  }

  // upload file
  upload(file: File, baseName: string, dirUploads: string) {
    const fd = new FormData();
    fd.append('baseName', baseName);
    fd.append('dirUploads', dirUploads);
    fd.append('file', file);

    return this.http.post<{ url: string }>(apiUploads, fd);
  }

  // rename file
  renameFile(fileUrl: string, baseName: string) {
    const params = { fileUrl, baseName };
    return this.http.post<{ url: string }>(`${apiUploads}/rename`, null, {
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
    return this.http.post<{ view: number }>(`${environment.apiPengumuman}/${id}/view`, {});
  }
}
