import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from 'src/environments/environment';
import { Auth } from 'src/app/models/auth.model';
import { User } from 'src/app/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = `${environment.API_URL}/auth`;

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<Auth>(`${this.API_URL}/login`, { email, password });
  }

  profile(token: string) {
    return this.http.get<User>(`${this.API_URL}/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  refreshToken(refreshToken: string) {
    return this.http.post(`${this.API_URL}/refresh-token`, refreshToken);
  }
}
