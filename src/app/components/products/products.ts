import { Component, EventEmitter, Input, NgZone, OnChanges, OnInit, Output, output, SimpleChanges } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { HighLightDirective } from '../../directives/high-light';
import { SquarePipe } from '../../pipes/square-pipe';
import { ProductCard } from '../../directives/product-card';
import { StaticProductsService } from '../../services/static-products-service';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api-service';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-products',
   standalone: true,
  imports: [CommonModule,FormsModule,SquarePipe,ProductCard,RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnChanges,OnInit {
  
  totalPrice :number=0;
  products: Iproduct[] = [];
  filteredProducts: Iproduct[] = [];
  isLoaded = false;
  @Output() onChangeTotalPrice:EventEmitter<number>;
  @Output() onSentProduct:EventEmitter<Iproduct>;
  @Input() CatID:number=0;

  constructor(private _apiProductService:ApiService,private zone:NgZone,
     private cdr: ChangeDetectorRef,
    private router:Router
  ){
    this.filteredProducts=this.products;

    this.onChangeTotalPrice=new EventEmitter<number>();
    this.onSentProduct=new EventEmitter<Iproduct>();
  }

  ngOnInit(): void {
    this.loadProducts();  

  } 

  loadProducts(){
    this._apiProductService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res;
        this.filteredProducts = res;
        this.isLoaded = true;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });

  }
  ngOnChanges(): void {
   if(this.CatID == 0){
    this.loadProducts();
  }
  else{
    this.filterProducts();
  }
        this.cdr.detectChanges();

  }

  addToCart(count:String,price:number,prod:Iproduct){
    this.totalPrice+= +count*price;

    this.onChangeTotalPrice.emit(this.totalPrice);
    this.onSentProduct.emit(prod);

  }

  filterProducts(){
    this._apiProductService.getProductByCat(this.CatID).subscribe({
      next:(res)=>{
        this.filteredProducts=res;
      },
      
     })
         
  }
  navigateToDetails(id:number){
    // this.router.navigateByUrl('/details/${id}');
    this.router.navigate(['/details',id]);

  }

  deleteProduct(id:number){
    this._apiProductService.deleteProduct(id).subscribe({
      next:()=>{
        alert("successFull");
        this.loadProducts();
      },
      error:(err)=>{console.log(err)}
    })
  }
  updateProduct(prod:Iproduct){
    this.router.navigateByUrl('/add-product', {
    state: {
      product: prod,
      mode: 'update'
    }
  });

  }
}
