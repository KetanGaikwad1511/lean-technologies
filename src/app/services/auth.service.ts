import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.service';


export type CheckEmailResponse = { exists: boolean; userId?: number };
export type UpdatePasswordRequest = { userId: number; newPassword: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}
  checkEmail(email: string): Observable<CheckEmailResponse> {
    const params = new HttpParams().set('email', email);
    return this.http.get<CheckEmailResponse>(`${environment.apiUrl}/auth/check-email`, { params });
  }
  updatePassword(body: UpdatePasswordRequest): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/auth/update-password`, body);
  }
}
