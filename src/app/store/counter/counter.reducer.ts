import { createReducer, on } from "@ngrx/store";
import { decreaseCounter, increaseCounter } from "./counter.action";

const initStatel=0;
export const counterReducer=createReducer(initStatel,
    on(increaseCounter,(state)=>++state),
    on(decreaseCounter,(state)=>--state)
)