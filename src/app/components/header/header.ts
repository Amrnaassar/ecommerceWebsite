import { Component, NgModule, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserAuthService } from '../../services/user-auth-service';
import { CommonModule, } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { changelangAction } from '../../store/language/language.action';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [RouterLinkActive,RouterLink,CommonModule,FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  isUserLoggedIn!:boolean;
  constructor(private _userAuthService:UserAuthService,
    private store:Store<{language:string}>
  ){

  }
  ngOnInit(): void {

    this.isUserLoggedIn=this._userAuthService.getUserLogged();
    this._userAuthService.authSubject().subscribe({
      next:(f)=>{
      this.isUserLoggedIn = f;
      }
    });

  }

  changeToAr(){
    this.store.dispatch(changelangAction({lang:'ar'}))

  }
  changeToEn(){
    this.store.dispatch(changelangAction({lang:'en'}))

  }

  

}
