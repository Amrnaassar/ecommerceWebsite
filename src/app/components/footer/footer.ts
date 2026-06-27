import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-footer',
  imports: [],
   standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  cnt!:number;
  counter:Observable<number>
  constructor(private store:Store<{counter:number}>){
    this.counter=this.store.select('counter');

    this.counter.subscribe((val)=>{
      this.cnt=val;
    })
  }
}
