import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { mataKuliah } from '../models/mata-kuliah.model';
import { environment } from '../../environments/environment';

const apiApprovalRequest = `${environment.apiApprovalRequest}`;
const apiMataKuliahApproval = `${environment.apiMataKuliahApproval}`;
const apiBase = `${environment.apiUrl}`;

@Injectable({ providedIn: 'root' })
export class mataKuliahService {
  constructor(private http: HttpClient) {}

  // get all approval request
  getAll(): Observable<mataKuliah[]> {
    return this.http.get<mataKuliah[]>(apiMataKuliahApproval);
  }

  // get all for guest
  getAllGuest(): Observable<mataKuliah[]> {
    return this.http.get<mataKuliah[]>(`${apiBase}/mata-kuliah/guest`);
  }

  // get by id
  getById(id: number): Observable<mataKuliah> {
    return this.http.get<mataKuliah>(`${apiBase}/mata-kuliah/${id}`);
  }

  // get by kode
  getByKode(kode: string): Observable<mataKuliah> {
    return this.http.get<mataKuliah>(`${apiBase}/mata-kuliah/kode/${kode}`);
  }

  // get by kurikulum
  getByKurikulum(idKurikulum: number): Observable<mataKuliah[]> {
    return this.http.get<mataKuliah[]>(`${apiBase}/mata-kuliah/kurikulum/${idKurikulum}`);
  }

  // get kurikulum list for dropdown
  getKurikulumList(): Observable<any[]> {
    return this.http.get<any[]>(`${apiBase}/kurikulum/guest`);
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
  search(search: string, kurikulum: string) {
    return this.http.get<mataKuliah[]>(apiMataKuliahApproval, {
      params: { search, kurikulum },
    });
  }
}
