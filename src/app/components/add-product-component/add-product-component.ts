import { Component, OnInit } from '@angular/core';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Iproduct } from '../../models/iproduct';
import { ApiService } from '../../services/api-service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-add-product-component',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './add-product-component.html',
  styleUrl: './add-product-component.css',
})
export class AddProductComponent implements OnInit{

  
  mode:'add' | 'update'='add';
  categories:Icategory[];
  selectedCatId:number=0;
  newProduct:Iproduct={} as Iproduct;
  constructor(private _apiservice:ApiService,private router:Router){
    this.categories=[
        {id:1,name:"Laptop"},
        {id:2,name:"Phone "},
        {id:3,name:"Tablet"},
      ]
  }
  ngOnInit(): void {
    const nav=history.state
    if(nav.mode==='update'){
    this.mode=nav.mode;
      this.newProduct=nav.product;
    }
    
  }
  addProduct(){
    this._apiservice.addProduct(this.newProduct).subscribe({
      next:()=>{
        alert("done");
        this.router.navigateByUrl('/products');

      },
      error:(err)=>{
        alert(err);
      }
    })
  }
  updateProduct(){
    this._apiservice.updateProduct(this.newProduct).subscribe({
      next:()=>{
        this.router.navigateByUrl('/products');
      },
      error:(err)=>{
        console.log(err);
      }
      
    })
  }

  
}
