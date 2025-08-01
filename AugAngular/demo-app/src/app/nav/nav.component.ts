import { Component, inject } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
     auth =inject(AuthService);
  router=inject(Router);
  logoutUser(){
    this.auth.logout();
    this.router.navigate(["/"])
  }


}
