import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icategory } from '../../models/icategory';
import { Products } from '../products/products';
import { DashPipePipe } from '../../pipes/dash-pipe-pipe';
import { Iproduct } from '../../models/iproduct';

@Component({
  selector: 'app-order',
   standalone: true,
  imports: [FormsModule,CommonModule,Products,DashPipePipe],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements AfterViewInit{

    selectedCatId:number=0;
    mydate:Date=new Date();
    categories: Icategory[];
    totalPrice:number=0;
    valDash:string="2343243242342";
    prod:string="";
    @ViewChild('myinput') myInput!:ElementRef;

    constructor(){
     this.categories=[
        {id:1,name:"Laptop"},
        {id:2,name:"Phone "},
        {id:3,name:"Tablet"},
      ]
    }
  ngAfterViewInit(): void {
   this.myInput.nativeElement.value="amr";
  }

    calcTotalPrice(price:number){
      this.totalPrice=price;
    }
    showProduct(prod:Iproduct)
    {
      this.prod= prod.name;

    }


}
