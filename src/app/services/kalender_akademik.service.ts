import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { kalender_akademik } from '../models/kalender_akademik.model';
import { environment } from '../../environments/environment';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apikalenderAkademikApproval = `${environment.apikalenderAkademikApproval}`;
const apiKalenderAkademIk = `${environment.apiKalenderAkademik}`;
const apiUploads = `${environment.apiUploads}`;

@Injectable({ providedIn: 'root' })
export class kalender_akademikService {
  constructor(private http: HttpClient) {}

  // getall approval
  getAllApproval(): Observable<kalender_akademik[]> {
    return this.http.get<kalender_akademik[]>(apikalenderAkademikApproval);
  }

  // getall guest
  getAllGuest(): Observable<kalender_akademik[]> {
    return this.http.get<kalender_akademik[]>(apiKalenderAkademIk);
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
    return this.http.get<kalender_akademik[]>(apikalenderAkademikApproval, {
      params: { search },
    });
  }

  // upload file
  upload(file: File, baseName: string, dirUploads: string) {
    const fd = new FormData();
    fd.append('baseName', baseName);
    fd.append('dirUploads', dirUploads);
    fd.append('file', file);

    return this.http.post<{ url: string; imageUrl?: string }>(apiUploads, fd);
  }

  renameFile(fileUrl: string, baseName: string) {
    const params = { fileUrl, baseName };
    return this.http.post<{ url: string; imageUrl?: string }>(`${apiUploads}/rename`, null, { params });
  }

  // delete file
  deleteFile(fileUrl: string) {
    return this.http.post<{ message: string }>(`${apiUploads}/delete`, null, {
      params: { fileUrl },
    });
  }
}
