import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StaticProductsService } from '../../services/static-products-service';
import { Iproduct } from '../../models/iproduct';
import { FormsModule } from '@angular/forms';
import { CommonModule ,Location} from '@angular/common';
import { SquarePipe } from '../../pipes/square-pipe';
import { ApiService } from '../../services/api-service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-details-component',
  imports: [FormsModule,CommonModule],
   standalone: true,
  templateUrl:'./details-component.html',
  styleUrl: './details-component.css',
})
export class DetailsComponent implements OnInit {

  currentId:number=0;
  product:Iproduct|null=null;
  ids:number[];
  i:number=0;
  constructor(private _activatedRouter:ActivatedRoute,
    private _staticProductService:StaticProductsService,
    private _apiProductService:ApiService,
    private _location:Location,
    private router:Router,
    private cdr: ChangeDetectorRef,
  ){
        this.ids=this._staticProductService.mapProductToIds();


  }
  
  ngOnInit(): void {
    this._activatedRouter.paramMap.subscribe((paramMap)=>{
    this.currentId=Number(paramMap.get('id'));
    // this.product=this._staticProductService.getProductById(this.currentId);
        this._apiProductService.getProductById(this.currentId).subscribe({
          next:(res)=>{
            this.product=res;
            console.log(this.product);
             this.cdr.detectChanges();
          },
          error:(err)=>{
            console.log(err);
          }
        })

    })
             this.i=this.ids.findIndex((p)=>p==this.currentId);

    
    // this.currentId=Number(this._activatedRouter.snapshot.paramMap.get('id'));
    // this.product=this._staticProductService.getProductById(this.currentId);
    
  }
  back(){
    this._location.back();
  }

  goPrev(){

      if(this.i>=0&&this.i<this.ids.length)

        this.router.navigate(['/details',this.ids[this.i-1]]);


  }
  goNext(){

    if(this.i>=0&&this.i<this.ids.length)
      this.router.navigate(['/details',this.ids[this.i+1]]);

  }

}
