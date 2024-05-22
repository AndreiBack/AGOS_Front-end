import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, tap } from 'rxjs';
import { Login } from 'src/app/models/login-model/login';
import { Usuario } from 'src/app/models/usuario-model/usuario';
import { JwtPayload, jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  api : string = 'http://192.168.56.108:8080/realms/RealmBack/protocol/openid-connect/token';

  http = inject(HttpClient);

  constructor() { }

  logar(login: Login): Observable<Usuario> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    const body = new HttpParams()
      .set('client_id', 'ClientBack')
      .set('username', login.username)
      .set('password', login.password)
      .set('grant_type', 'password')
      .set('client_secret', 'YUHGFM94tf6HrplVz4XSbo3I7hAWWQes'); // Caso necessário

    return this.http.post<Usuario>(this.api, body.toString(), { headers })
      .pipe(
        tap((response: Usuario) => {
          this.addToken(response.access_token); // Adiciona o token ao localStorage
        }),
        catchError((error: any): Observable<never> => {
          console.error('Login failed', error);
          throw error;
        })
      );
  }

  deslogar(): Observable<any>{
    return this.http.get<any>(this.api + '/deslogar');
  }

  addToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getId() {
    return this.decodeToken().id;
  }

  getNome() {
    return this.decodeToken().nome;
  }

  getRole() {
    return this.decodeToken().role;
  }

  removeToken() {
    localStorage.removeItem('token');
  }

  decodeToken() {
    const token = this.getToken() as string;
    return jwtDecode<Usuario>(token);
  }

  hasPermission(role: string) {
    return role === this.decodeToken().role;
  }
}
