import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { kurikulum } from '../models/kurikulum.model';
import { environment } from '../../environments/environment';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apiKurikulumApproval = `${environment.apiKurikulumApproval}`;
const apiUploads = `${environment.apiUploads}`;
const apiBase = `${environment.apiUrl}`;

@Injectable({ providedIn: 'root' })
export class kurikulumService {
  constructor(private http: HttpClient) {}

  // getall
  getAll(): Observable<kurikulum[]> {
    return this.http.get<kurikulum[]>(apiKurikulumApproval);
  }

  // getall for guest
  getAllGuest(): Observable<kurikulum[]> {
    return this.http.get<kurikulum[]>(`${apiBase}/kurikulum/guest`);
  }

  // get by id
  getById(id: number): Observable<kurikulum> {
    return this.http.get<kurikulum>(`${apiBase}/kurikulum/${id}`);
  }

  // get by kode
  getByKode(kode: string): Observable<kurikulum> {
    return this.http.get<kurikulum>(`${apiBase}/kurikulum/kode/${kode}`);
  }

  getdtoProdi(): Observable<any[]> {
    return this.http.get<any[]>(`${apiBase}/prodi/dto`);
  }

  // fetch all full prodi details
  getAllProdi(): Observable<any[]> {
    return this.http.get<any[]>(`${apiBase}/prodi`);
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
  search(search: string, prodi: string, kondisi: string) {
    return this.http.get<kurikulum[]>(apiKurikulumApproval, {
      params: { search, prodi, kondisi },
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
