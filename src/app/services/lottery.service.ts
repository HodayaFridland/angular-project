import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User, UserRead } from '../models/user';
import { GiftModel } from '../models/gift';

@Injectable({
  providedIn: 'root'
})
export class LotteryService {
 
  baseUrl='https://localhost:7150/api/Lottery';
  http:HttpClient=inject(HttpClient);
  constructor() { }

  lottery(giftId:number):Observable<UserRead>{
    return this.http.post<UserRead>(`${this.baseUrl}/gift/${giftId}`,{});}

  getTotalIncome():Observable<number>{
    return this.http.get<number>(`${this.baseUrl}/income-total`);
  }
  getGiftsWhithOutWinners():Observable<GiftModel[]>{
    return this.http.get<GiftModel[]>(`${this.baseUrl}`);
}
}