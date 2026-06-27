import { Component } from '@angular/core';
import { UserAuthService } from '../../services/user-auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isUserLogged:boolean;
  constructor(private _userAuth:UserAuthService){
    this.isUserLogged=_userAuth.getUserLogged();
  }

  login(){
    this._userAuth.login();
     this.isUserLogged=this._userAuth.getUserLogged();
  }
  logout(){
    this._userAuth.logout();
     this.isUserLogged=this._userAuth.getUserLogged();

  }
}
