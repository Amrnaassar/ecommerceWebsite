import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighLight]',
    standalone: true

})
export class HighLightDirective implements OnChanges{

  @Input() externalColor:string='gray'
  @Input("appHighLight") defaultColor:string="red";

  constructor(private ele:ElementRef){

  }
  ngOnChanges(): void {
    this.ele.nativeElement.style.backgroundColor=this.defaultColor;

  }
  @HostListener('mouseover') over(){
    this.ele.nativeElement.style.backgroundColor=this.externalColor;


  };
   @HostListener('mouseout') out(){
    this.ele.nativeElement.style.backgroundColor=this.defaultColor;
  }
}
