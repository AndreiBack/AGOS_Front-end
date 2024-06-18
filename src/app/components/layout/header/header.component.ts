import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';
import { Usuario } from 'src/app/models/usuario-model/usuario';
import { LoginService } from 'src/app/service/login-service/login.service';
import { UsuarioService } from 'src/app/service/usuario-service/usuario.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  usuario: Usuario = new Usuario();
  estaLogado: boolean = false; // Variável para controlar se o usuário está logado

  constructor(
    private loginService: LoginService,
    private usuarioService: UsuarioService,
    private keycloakService: KeycloakService, // Injete seu serviço Keycloak aqui
    private router: Router
  ) {
    if (localStorage.getItem("token")) {
      this.inicializarUsuario();
    }

    this.verificarLogin();
  }

  inicializarUsuario() {
    this.usuario.id = this.loginService.getId();
    this.usuario.nome = this.keycloakService.getUsername();
    this.usuario.role = this.loginService.getRole();
  }

  verificarLogin() {
    this.estaLogado = this.keycloakService.isLoggedIn(); // Verifica se o usuário está autenticado
  }

  login() {
    this.keycloakService.login(); // Chame o método de logout do KeycloakService
  }
  logout() {
    this.keycloakService.logout('http://localhost:4200'); // Chame o método de logout do KeycloakService
  }
}
