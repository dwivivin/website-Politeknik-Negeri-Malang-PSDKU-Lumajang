import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { dosen } from '../models/dosen.model';
import { environment } from '../../environments/environment';
import { prodi } from '../models/prodi.model';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apiDosenApproval = `${environment.apiDosenApproval}`;
const apiUploads = `${environment.apiUploads}`;
const apiBase = `${environment.apiUrl}`;

@Injectable({ providedIn: 'root' })
export class dosenService {
  constructor(private http: HttpClient) {}

  // getall
  getAll(): Observable<dosen[]> {
    return this.http.get<dosen[]>(apiDosenApproval);
  }

  // dto prodi
  getdtoProdi(): Observable<prodi[]> {
    return this.http.get<prodi[]>(`${apiBase}/prodi/dto`);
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
  search(search: string, prodi: string) {
    return this.http.get<dosen[]>(apiDosenApproval, {
      params: { search, prodi },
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
}
