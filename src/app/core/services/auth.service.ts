import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, map, tap } from 'rxjs/operators';
import { of, Observable, throwError, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'jwt_token';
  
  // State signals
  isAuthenticated = signal<boolean>(this.hasToken());
  isAdmin = signal<boolean>(this.checkIfAdmin());

  constructor(private http: HttpClient, private router: Router) {}

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  // Simplified admin check - in a real app, you would decode the JWT to check the role claim.
  private checkIfAdmin(): boolean {
    const token = localStorage.getItem(this.tokenKey);
    if (!token) return false;
    
    try {
      // Very basic JWT decode for demo (not secure for real validation, backend does the real validation)
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.role === 'Admin' || payload.role === 'admin';
    } catch (e) {
      // Fallback for mock testing if not a real JWT
      return localStorage.getItem('userRole') === 'Admin';
    }
  }

  login(credentials: any): Observable<any> {
    // Mock Authentication for testing
    if (credentials.email === 'admin@yoga.com' && credentials.password === 'password123') {
      const mockResponse = {
        token: 'mock-admin-token',
        role: 'Admin'
      };
      
      return of(mockResponse).pipe(
        delay(500), // Simulate network latency
        tap(response => {
          localStorage.setItem(this.tokenKey, response.token);
          localStorage.setItem('userRole', response.role);
          this.isAuthenticated.set(true);
          this.isAdmin.set(this.checkIfAdmin());
        })
      );
    } else if (credentials.email === 'user@yoga.com' && credentials.password === 'password123') {
      const mockResponse = {
        token: 'mock-user-token',
        role: 'User'
      };
      
      return of(mockResponse).pipe(
        delay(500),
        tap(response => {
          localStorage.setItem(this.tokenKey, response.token);
          localStorage.setItem('userRole', response.role);
          this.isAuthenticated.set(true);
          this.isAdmin.set(this.checkIfAdmin());
        })
      );
    }

    // Simulate invalid credentials
    return throwError(() => new Error('Invalid credentials')).pipe(delay(500));
  }

  register(userData: any): Observable<any> {
    return this.http.post<any>('/api/auth/register', userData);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('userRole');
    this.isAuthenticated.set(false);
    this.isAdmin.set(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}
