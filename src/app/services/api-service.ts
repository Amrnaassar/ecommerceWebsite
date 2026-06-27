import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable} from '@angular/core';
import { Observable } from 'rxjs';
import { Iproduct } from '../models/iproduct';
import { environment } from '../../environments/environment.development';
import { UserAuthService } from './user-auth-service';

@Injectable({
    providedIn:'root'
})
export class ApiService {
    constructor(private _httpClient:HttpClient,private _userAuth:UserAuthService)
    {

    }

    getAllProducts():Observable<Iproduct[]>{
        return this._httpClient.get<Iproduct[]>(`${environment.baseUrl}/products`,{
            headers:new HttpHeaders({
                "authorization":this._userAuth.getUserToken()
            })
        });
    }
    getProductById(id:number):Observable<Iproduct>{
        return this._httpClient.get<Iproduct>(`${environment.baseUrl}/products/${id}`);
    }
    getProductByCat(catID:number):Observable<Iproduct[]>{
        return this._httpClient.get<Iproduct[]>(`${environment.baseUrl}/products`,{
            params:new HttpParams().set('catId',catID)
        });
    }
    addProduct(newProd:Iproduct):Observable<Iproduct>{
       return this._httpClient.post<Iproduct>(`${environment.baseUrl}/products`,newProd);
    }
    deleteProduct(id:number):Observable<Iproduct>{
        return this._httpClient.delete<Iproduct>(`${environment.baseUrl}/products/${id}`)
    }
    updateProduct(prod:Iproduct):Observable<Iproduct>{
        return this._httpClient.put<Iproduct>(`${environment.baseUrl}/products/${prod.id}`,prod);

    }
    
}
