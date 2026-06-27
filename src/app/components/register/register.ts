import { CommonModule, JsonPipe, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
   standalone: true,
  imports: [FormsModule,ReactiveFormsModule,JsonPipe,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  userRegisterForm:FormGroup;
  constructor(){
    this.userRegisterForm=new FormGroup({
      name:new FormControl('',[Validators.pattern('^[a-zA-z]{3,15}$'),Validators.required]),
      email:new FormControl(''),
      password:new FormControl(''),
      address:new FormGroup({
        city:new FormControl(''),
        street:new FormControl(''),
      }),
      phoneNums:new FormArray([new FormControl('')])

  })
  }

  register(){
    console.log(this.userRegisterForm.value);
  }

  addPhoneNumber(){
    this.phones.push(new FormControl(''));
    
  }
  deletePhone(i:number){
    this.phones.removeAt(i);
  }

  get name(){
    return this.userRegisterForm.get('name');
  }
  get phones(){
    return this.userRegisterForm.get('phoneNums') as FormArray;
  }

}
