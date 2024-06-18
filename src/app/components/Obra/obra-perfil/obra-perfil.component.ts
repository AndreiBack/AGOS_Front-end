import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Obra } from 'src/app/models/obra-model/obra';
import { Usuario } from 'src/app/models/usuario-model/usuario';
import { LoginService } from 'src/app/service/login-service/login.service';
import { ObraService } from 'src/app/service/obra-service/obra.service';
import { UsuarioService } from 'src/app/service/usuario-service/usuario.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-obra-perfil',
  templateUrl: './obra-perfil.component.html',
  styleUrls: ['./obra-perfil.component.scss']
  
})
export class ObraPerfilComponent {
  obra!: Obra;


  constructor(
    private obraService: ObraService,
    private route: ActivatedRoute, // Injete o ActivatedRoute
    private router: Router
  ) {
    this.route.params.subscribe(params => {
      const obraId = params['id'];
      this.obraService.findById(obraId).subscribe((data) => {
        console.log(data);
        this.obra = data;
      });
    });
  }


  navigateToForm( id:number) {
    this.router.navigate(['/obra/form',id]);
  }


  verificarParticipacao() {
 
  }

  participar() {
  }
  
  

  sair() {
  }
}
