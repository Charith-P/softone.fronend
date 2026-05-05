import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface UserDTO {
  username: string;
  password: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
 private apiUrl = 'https://localhost:44321/api/Loging';

  constructor(private http: HttpClient) {}

  register(dto: UserDTO): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/register`, dto);
  }

  login(dto: UserDTO): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/login`, dto).pipe(
      tap(() => {
     
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', dto.username);
        localStorage.setItem('password', dto.password);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('password');
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  // ✅ Used by interceptor to build Authorization header
  getCredentials(): { username: string; password: string } | null {
    const username = localStorage.getItem('username');
    const password = localStorage.getItem('password');
    if (username && password) return { username, password };
    return null;
  }
}