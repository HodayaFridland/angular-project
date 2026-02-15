import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Order } from '../models/order';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BasketService {
baseUrl='https://localhost:7150/api/Order'
http:HttpClient=inject(HttpClient)

constructor() { }

AddItemToBasket(giftId:number,quantity:number):Observable<Order[]>{
    return this.http.post<Order[]>(`${this.baseUrl}/basket/add?giftId=${giftId}&quantity=${quantity}`, {})
  }


  GetBasket():Observable<Order[]>{
    return this.http.get<Order[]>(`${this.baseUrl}/basket`)
  }

  RemoveItemFromBasket(giftId:number):Observable<boolean>{
    return this.http.delete<boolean>(`${this.baseUrl}/basket/remove/${giftId}`)
  }

  ConfirmBasket():Observable<boolean>{
  return this.http.put<boolean>(`${this.baseUrl}/basket/confirm`,{})
}

}
