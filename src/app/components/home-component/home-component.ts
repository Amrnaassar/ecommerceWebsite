import { Component, OnDestroy, OnInit } from '@angular/core';
import { NotificationService } from '../../services/notification-service';
import { Observable, Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { decreaseCounter, increaseCounter } from '../../store/counter/counter.action';

@Component({
  selector: 'app-home-component',
  imports: [],
   standalone: true,
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
       cnt!:number;
        counter:Observable<number>
        constructor(private store:Store<{counter:number}>){
          this.counter=this.store.select('counter');
      
          this.counter.subscribe((val)=>{
            this.cnt=val;
          })
        }

      icreaseCnt(){
        this.store.dispatch(increaseCounter())
      } 
      decreaseCnt(){
        this.store.dispatch(decreaseCounter())
      } 
  
  // subscription!:Subscription;

  // constructor(private _NotificationSer:NotificationService)
  // {

  // }
  // ngOnDestroy(): void {
  //   this.subscription.unsubscribe();
  // }
  // ngOnInit(): void {
  //  this.subscription= this._NotificationSer.getNotifications().subscribe({
  //     next:(notifi)=>{
  //       alert(notifi);
  //     },
  //     error:(err)=>{
  //       alert(err);
  //     },
  //     complete:()=>{
  //       alert('Complet successfull');
  //     }



  //   });
    
  // }

}
