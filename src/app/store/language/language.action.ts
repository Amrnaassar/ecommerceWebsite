import { createAction, props } from "@ngrx/store";

export const changelangAction=createAction('changelang',props<{lang:string}>())