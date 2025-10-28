import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'https://dummyjson.com';
  private tokenKey = 'authToken';

  constructor(private http: HttpClient) { }

  /**
   * Hits the auth/login endpoint
   * @param username Username
   * @param password Paswwrod
   * @returns Data stream (Observable) containing the access token and user data
   */
  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/auth/login`, { username, password }).pipe(
      
      // Tap the response to local-storage it.
      tap(response => {
        if (response?.accesToken) {
          localStorage.setItem(this.tokenKey, response.accesToken);
        }
      })
    );
  }

  /*
  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }
  */

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}
