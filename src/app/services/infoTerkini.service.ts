import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { infoTerkini } from '../models/infoTerkini.model';
import { environment } from '../../environments/environment';

const apiInfo = `${environment.apiUrl}/info-terkini`;
const apiInfoApproval = `${apiInfo}/approvalRequest`;
const apiApprovalRequest = `${environment.apiApprovalRequest}`;

@Injectable({ providedIn: 'root' })
export class infoTerkiniService {
  constructor(private http: HttpClient) {}

  // ---------- publik (navbar) ----------
  getAllGuest(): Observable<infoTerkini[]> {
    return this.http.get<infoTerkini[]>(apiInfo);
  }

  // ---------- admin ----------
  getAll(): Observable<infoTerkini[]> {
    return this.http.get<infoTerkini[]>(apiInfoApproval);
  }

  search(search: string) {
    const params: any = {};
    if (search) params.search = search;
    return this.http.get<infoTerkini[]>(apiInfoApproval, { params });
  }

  createApproval(payload: any): Observable<any> {
    return this.http.post<any>(apiApprovalRequest, payload);
  }

  updateApproval(id: number, body: any) {
    return this.http.put(`${apiApprovalRequest}/${id}/update`, body);
  }
}
