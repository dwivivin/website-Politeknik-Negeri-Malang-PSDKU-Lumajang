import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { approvalRequest } from '../models/approvalRequest.model';

const API = `${environment.apiApprovalRequest}`;

@Injectable({ providedIn: 'root' })
export class ApprovalRequestService {
  constructor(private http: HttpClient) {}

  // getall
  getAll(): Observable<approvalRequest[]> {
    return this.http.get<approvalRequest[]>(`${environment.apiApprovalRequest}`);
  }

  approve(id: number, namaTabel: String) {
    return this.http.post<{ message: string }>(`${environment.apiApprovalRequest}/${id}/approve/${namaTabel}`, {});
  }

  reject(id: number) {
    return this.http.put<{ message: string }>(`${environment.apiApprovalRequest}/${id}/reject`, {});
  }

  // rejectDelete(id: number) {
  //   return this.http.put<{ message: string }>(
  //     `${environment.apiApprovalRequest}/${id}/rejectDelete`,
  //     {},
  //   );
  // }

  deleteApproval(id: number) {
    return this.http.delete<{ message: string }>(`${environment.apiApprovalRequest}/${id}`);
  }

  // edit yang status sudah ke approve
  applyUpdate(id: number, nama_tabel: string) {
    return this.http.post<{ message: string }>(
      `${environment.apiApprovalRequest}/${id}/approve-update/${nama_tabel}`,
      {},
    );
  }
}
