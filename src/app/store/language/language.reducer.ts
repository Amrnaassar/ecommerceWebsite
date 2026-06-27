import { createReducer,on } from "@ngrx/store";
import { changelangAction } from "./language.action";

const initlang=localStorage.getItem('lang')?localStorage.getItem('lang'):'en';
export const langReducer=createReducer(initlang,
    on(changelangAction,(state,action) => action.lang)
)