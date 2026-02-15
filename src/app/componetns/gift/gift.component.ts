import { Component, Inject, inject, OnInit } from '@angular/core';
import { GiftService } from '../../services/gift.service';
import { GiftModel } from '../../models/gift';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { map, Observable } from 'rxjs';
import { Donor } from '../../models/donor';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { DialogModule   } from 'primeng/dialog';
import { AuthService } from '../../services/auth.service';
import { BasketService } from '../../services/basket.service';
import { OrderService } from '../../services/order.service';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-gift',
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
  FormsModule,DialogModule,InputNumberModule,CardModule
  ],
  standalone: true,
  templateUrl: './gift.component.html',
  styleUrl: './gift.component.scss'
})
export class GiftComponent {
giftsrv: GiftService = inject(GiftService);
auth:AuthService = inject(AuthService);
orderSrv:OrderService=inject(OrderService);
basketSrv = inject(BasketService);
gifts$ = this.giftsrv.getAllGifts();
displayEditDialog = false;
isEditMode = false;
selectedGift: GiftModel | null = null;
isAdmin=false;
  searchGiftName: string = '';
  searchDonorName: string = '';
  searchMinPurchases?: number;
  minprice?:number;
  maxprice?:number;
  category?:string;
 ngOnInit(){
  this.gifts$ = this.giftsrv.getAllGifts();
  this.isAdmin=this.auth.isAdmin();
}

 addToBasket(giftId: number, quantity: number) {
    this.basketSrv.AddItemToBasket(giftId, quantity).subscribe( {
      next: (created) => {
        console.log(`Added gift with ID ${giftId} and quantity ${quantity} to basket`);
        if(created){
          alert(`המתנה נוספה לסל בהצלחה!`);
        }
      },
      error: (error) => {
        console.error('Error adding gift to basket:', error);
        alert('למתנה זו כבר נערכה הגרלה ולא ניתן לרכוש כרטיסים עבורה');
      }
    });
        
      }
  add(gift: GiftModel) {
    this.giftsrv.createGift(gift).subscribe(created => {
      this.gifts$ = this.giftsrv.getAllGifts();
      
    });
  }

  update(giftId: number, gift: GiftModel) {
    this.giftsrv.updateGift(giftId, gift).subscribe(created => {
      this.gifts$ = this.giftsrv.getAllGifts();
    });
  }

  delete(giftId: number) {
    this.giftsrv.deleteGift(giftId).subscribe(() => {
      this.gifts$ = this.giftsrv.getAllGifts();
    });
  }
  
getAllGiftsByCategoryPrice(minPrice?:number,maxPrice?:number,category?:string){
this.gifts$ = this.orderSrv.getAllGifts(minPrice,maxPrice,category);
}
   
getById(giftId: number) : Observable<GiftModel> {
  return this.giftsrv.getGiftById(giftId);
}

getDonor(giftId: number): Observable<Donor> {
  return this.giftsrv.getDonor(giftId);
}
getPriceByGiftId(giftId: number): Observable<number> {
  return this.giftsrv.getPriceByGiftId(giftId);
}

getOrders(giftId:number){
 return this.orderSrv.getOrders(giftId)
}

getAllGifts(minPrice?:number,maxPrice?:number,category?:string):Observable<GiftModel[]>{
  return this.orderSrv.getAllGifts(minPrice,maxPrice,category);
}

getGiftBynumberOfPurchases(minPurchases: number): Observable<GiftModel[]> {
  return this.giftsrv.getGiftsByNumberOfPurchases(minPurchases);
}

openEditDialog(gift: GiftModel) {
    this.selectedGift = { ...gift }; // clone to avoid editing directly
     this.isEditMode = true
    this.displayEditDialog = true;
  }
  openAddDialog() {
  this.selectedGift = {
    id: 0,
    giftName: '',
    imageUrl: '',
    descriptoin: '',
    price: 0
  } as GiftModel;

  this.isEditMode = false;
  this.displayEditDialog = true;
}


  saveEdit() {
    if (!this.selectedGift) return;

    this.giftsrv.updateGift(this.selectedGift.id, this.selectedGift)
      .subscribe(() => {
        this.displayEditDialog = false;
        this.gifts$ = this.giftsrv.getAllGifts();
      });
  }

saveGift() {
  if (!this.selectedGift) return;
  if (this.isEditMode) {
    this.giftsrv.updateGift(this.selectedGift.id, this.selectedGift)
      .subscribe(() => {
        this.displayEditDialog = false;
        this.gifts$ = this.giftsrv.getAllGifts();
      });
      console.log('Updating gift:', this.selectedGift);
  } else {
    this.giftsrv.createGift(this.selectedGift)
      .subscribe(() => {
        this.displayEditDialog = false;
        this.gifts$ = this.giftsrv.getAllGifts();
      });
 console.log('Updating gift:', this.selectedGift);
  }
}
 onSearchChange() {
  console.log(this.searchGiftName, this.searchDonorName, this.searchMinPurchases);
  if (this.searchGiftName) {
    this.gifts$ = this.giftsrv.getGiftByName(this.searchGiftName).pipe(
      map(gift => [gift])
    );
  } else if (this.searchDonorName) {
    this.gifts$ = this.giftsrv.getGiftsByDonor(this.searchDonorName);
  } else if (this.searchMinPurchases != null) {
    this.gifts$ = this.giftsrv.getGiftsByNumberOfPurchases(this.searchMinPurchases);
  } else {
    this.gifts$ = this.giftsrv.getAllGifts();
  }
}}

