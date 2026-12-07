import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private apiBaseUrl = 'http://localhost:3000/api';
  private tokenKey = 'travlr-token';

  constructor(private http: HttpClient) { }

  public getToken(): string {
    return localStorage.getItem(this.tokenKey) || '';
  }

  public saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/login`, {
      email: user.email,
      name: user.name,
      password: passwd
    }).pipe(
      tap((res: AuthResponse) => {
        if (res && res.token) {
          this.saveToken(res.token);
        }
      })
    );
  }

  public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/register`, {
      email: user.email,
      name: user.name,
      password: passwd
    }).pipe(
      tap((res: AuthResponse) => {
        if (res && res.token) {
          this.saveToken(res.token);
        }
      })
    );
  }

  public logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  public isLoggedIn(): boolean {
    const token: string = this.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.exp > (Date.now() / 1000);
      } catch {
        return false;
      }
    }
    return false;
  }

  public getCurrentUser(): User {
    const token: string = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));
    return { email, name } as User;
  }
}
