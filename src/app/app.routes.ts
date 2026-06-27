import { Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { AboutUsComponent } from './components/about-us-component/about-us-component';
import { Order } from './components/order/order';
import { Products } from './components/products/products';
import { NotFoundComponent } from './components/not-found-component/not-found-component';
import { VisionComponent } from './components/vision-component/vision-component';
import { ValuesComponent } from './components/values-component/values-component';
import { DetailsComponent } from './components/details-component/details-component';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';
import { AddProductComponent } from './components/add-product-component/add-product-component';
import { Register } from './components/register/register';

export const routes: Routes = [
    {path:"",redirectTo:'home',pathMatch:'full'},
    {path:'home',component:HomeComponent},
    {path:'aboutUs',component:AboutUsComponent,
        children:[
            {path:'',redirectTo:'vision',pathMatch:'full'},
            {path:'vision',component:VisionComponent},
            {path:'values',component:ValuesComponent},
        ]
    },
    {path:'order',component:Order},
    {path:'products',component:Products,canActivate:[authGuard]},
    {path:'add-product',component:AddProductComponent},
    {path:'details/:id',component:DetailsComponent},
    {path:'login',component:Login},
    {path:'register',component:Register},

    {path:'**',component:NotFoundComponent},

];
