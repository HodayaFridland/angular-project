import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../models/order';
import { GiftModel, GiftWithWinner } from '../models/gift';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
baseUrl='https://localhost:7150/api/Order'

  http:HttpClient=inject(HttpClient);

  constructor() { }

  getOrders(giftId:number):Observable<Order[]>
  {
    return this.http.get<Order[]>(`${this.baseUrl}/gift/${giftId}`);
  }
  getGiftsDesc():Observable<GiftModel[]>
  {
    return this.http.get<GiftModel[]>(`${this.baseUrl}/gifts/desc`);
  }
    getGiftsPopular():Observable<GiftModel[]>
  {
    return this.http.get<GiftModel[]>(`${this.baseUrl}/gifts/popular`);
  }
  getpurchasers():Observable<User[]>
  {
    return this.http.get<User[]>(`${this.baseUrl}/purchasers`);
  }

  getAllGifts(minPrice?:number,maxPrice?:number,category?:string):Observable<GiftModel[]>{
    let params:any={};
    if(minPrice!==undefined) params.minPrice=minPrice;
    if(maxPrice!==undefined) params.maxPrice=maxPrice;
    if(category) params.category=category;
    return this.http.get<GiftModel[]>(`${this.baseUrl}/gifts`,{params});
  }
  getGiftsWithWinners():Observable<GiftWithWinner[]>{
    return this.http.get<GiftWithWinner[]>(`${this.baseUrl}/gifts/winners`);
  }
  getGiftById(giftId:number):Observable<Order[]>{
    return this.http.get<Order[]>(`${this.baseUrl}/gift/${giftId}`);
  }}