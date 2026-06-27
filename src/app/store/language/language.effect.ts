import { Actions, createEffect, ofType } from "@ngrx/effects";
import { changelangAction } from "./language.action";
import {tap} from "rxjs"
import { Injectable } from "@angular/core";

@Injectable()
export class LanguageEffect{
    
    saveLanguage=createEffect(()=>this.action.pipe(
        ofType(changelangAction),
        tap((action)=>{
            localStorage.setItem('lang',action.lang)
        })
    ),{dispatch:false})
    constructor(private action:Actions){

    }
}