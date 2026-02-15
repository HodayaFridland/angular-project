import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GiftModel } from '../models/gift';
import { Donor } from '../models/donor';

@Injectable({
  providedIn: 'root'
})
export class GiftService {
 
baseUrl = 'https://localhost:7150/api/Gift';
http: HttpClient = inject(HttpClient);
constructor() { }

getAllGifts():Observable<GiftModel[]> {
  return this.http.get<GiftModel[]>(this.baseUrl);
}

getGiftById(id:number):Observable<GiftModel> {
  return this.http.get<GiftModel>(`${this.baseUrl}/${id}`);
}

createGift(gift:GiftModel):Observable<GiftModel> {
  return this.http.post<GiftModel>(this.baseUrl,gift)
}
updateGift(id:number,gift:GiftModel):Observable<GiftModel> {
  return this.http.put<GiftModel>(`${this.baseUrl}/${id}`,gift)
}
deleteGift(id:number):Observable<void> {
  return this.http.delete<void>(`${this.baseUrl}/${id}`);
}
getDonor(giftId:number):Observable<Donor> {
  return this.http.get<Donor>(`${this.baseUrl}/donor/${giftId}`);
}
getGiftsByDonor(donorName:string):Observable<GiftModel[]> {
  return this.http.get<GiftModel[]>(`${this.baseUrl}/donor/by-name/${donorName}`);
}
getGiftByName(giftName:string):Observable<GiftModel> {
  return this.http.get<GiftModel>(`${this.baseUrl}/by-name/${giftName}`);
}
getPriceByGiftId(giftId:number):Observable<number> {
  return this.http.get<number>(`${this.baseUrl}/price/${giftId}`);
}
getGiftsByNumberOfPurchases(minPurchases:number):Observable<GiftModel[]> {
  return this.http.get<GiftModel[]>(`${this.baseUrl}/bypurchase/${minPurchases}`);
}
}