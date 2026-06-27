import { Injectable } from '@angular/core';
import { Iproduct } from '../models/iproduct';


@Injectable({
  providedIn: 'root'
})
export class StaticProductsService {
      products :Iproduct[];
    constructor(){
        this.products=[
        {id:100,name:"laptop lenovo",price:30000,imgUrl:"https://placehold.co/600x400",quantity:3,catId:1},
        {id:200,name:"laptop hp",price:25000,imgUrl:"https://placehold.co/600x400",quantity:2,catId:1},
        {id:300,name:"iphone 17 pro",price:70000,imgUrl:"https://placehold.co/600x400",quantity:0,catId:2},
        {id:400,name:"samsung ultra",price:50000,imgUrl:"https://placehold.co/600x400",quantity:1,catId:2},
        {id:500,name:"table lenovo",price:15000,imgUrl:"https://placehold.co/600x400",quantity:2,catId:3},
        {id:600,name:"table samsung",price:20000,imgUrl:"https://placehold.co/600x400",quantity:3,catId:3},
    ]
    }
    getAllProducts():Iproduct[]{
        return this.products;
    }
    getProductsByCatId(catId:number):Iproduct[]{
        return (catId==0)?this.products:this.products.filter((i)=>i.catId==catId);
    }
    getProductById(id:number):Iproduct|null{
        let findProduct=this.products.find((prod)=>prod.id==id);

        return(findProduct? findProduct:null);
    }
    mapProductToIds():number[]{
        return this.products.map((p)=>p.id);
    }
}
