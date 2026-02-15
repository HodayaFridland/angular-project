import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Donor } from '../models/donor';

@Injectable({
  providedIn: 'root'
})
export class DonorService {

  baseUrl='https://localhost:7150/api/Donor';
  http:HttpClient=inject (HttpClient);
  
  constructor() { }

GetAllDonors(name?: string, email?: string, giftName?: string): Observable<Donor[]> {
  let params = new HttpParams();
  if (name) params = params.set('name', name);
  if (email) params = params.set('email', email);
  if (giftName) params = params.set('giftName', giftName);
  return this.http.get<Donor[]>(this.baseUrl, { params });
}
 GetDonorById(id:number): Observable<Donor> {
    return this.http.get<Donor>(
      `${this.baseUrl}/${id}`);
  }

   CreateDonor(data: Donor): Observable<Donor> {
      return this.http.post<Donor>(
        `${this.baseUrl}`,data);
    }
 UpdateDonor(id:number,data: Donor): Observable<Donor> {
      return this.http.put<Donor>(
        `${this.baseUrl}/${id}`,data);
    }
 DeleteDonor( id:number): Observable<any> {
      return this.http.delete<any>(
        `${this.baseUrl}/${id}`);
    }

}
