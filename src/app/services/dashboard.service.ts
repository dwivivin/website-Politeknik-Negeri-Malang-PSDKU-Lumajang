import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface DashboardStats {
  totalMahasiswa: number;
  totalDosen: number;
  totalHadir: number;
  totalBerita: number;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiDashboard = `${environment.apiUrl}/dashboard/stats`;

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(this.apiDashboard);
  }
}
