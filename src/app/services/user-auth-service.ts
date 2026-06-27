import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
    private _authSubject!: BehaviorSubject<boolean>;
    constructor(){
        this._authSubject=new BehaviorSubject<boolean>(false);
    }
    login(){
        localStorage.setItem('token',"fanlasfnsanfasfafa");
        this._authSubject.next(true);
    }
    logout(){
        localStorage.removeItem('token');
        this._authSubject.next(false);
    }
    getUserLogged():boolean{
        return localStorage.getItem('token') ? true : false;
    }
    authSubject(): BehaviorSubject<boolean> {
        return this._authSubject;
    }

    getUserToken():any{
        return localStorage.getItem('token');
    }

}
