import { Directive, ElementRef, HostListener, Input, input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appProductCard]',
    standalone: true

})
export class ProductCard implements OnChanges {

  @Input("appProductCard") BGcolor:string="red";

  constructor(private ele:ElementRef){

  }
  ngOnChanges(): void {
        this.ele.nativeElement.style.backgroundColor=this.BGcolor;

  }
  
  @HostListener('mouseover') over(){
      this.ele.nativeElement.style.boxShadow =     '0 0 30px 10px rgba(0,0,0,0.4)';;
  };
   @HostListener('mouseout') out(){
      this.ele.nativeElement.style.boxShadow =    'none';
  }
}
