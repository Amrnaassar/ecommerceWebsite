import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Products } from './components/products/products';
import { Footer } from './components/footer/footer';
import { Order } from './components/order/order';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [Header,Footer,RouterOutlet,AsyncPipe], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerceApp');
  dir='ltr'
  language$!:Observable<string>
  constructor(private store:Store<{language:string}>){
    this.language$=this.store.select('language');
    this.language$.subscribe((val)=>{
      this.dir=(val=='en')?'ltr':'rtl'
    })
  }
}
