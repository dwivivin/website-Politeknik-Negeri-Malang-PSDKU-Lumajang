import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { prodi } from '../models/prodi.model';
import { environment } from '../../environments/environment';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apiProdiApproval = `${environment.apiProdiApproval}`;
const apiUploads = `${environment.apiUploads}`;

@Injectable({ providedIn: 'root' })
export class prodiService {
  constructor(private http: HttpClient) {}

  // getall
  getAll(): Observable<prodi[]> {
    return this.http.get<prodi[]>(apiProdiApproval);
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
  search(search: string) {
    return this.http.get<prodi[]>(apiProdiApproval, {
      params: { search },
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
