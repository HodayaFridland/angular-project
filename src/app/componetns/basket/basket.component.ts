import { Component, inject } from '@angular/core';
import { BasketService } from '../../services/basket.service';
import { GiftModel } from '../../models/gift';

import { Order } from '../../models/order';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-basket',
  imports: [CommonModule],
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.scss'
})
export class BasketComponent {
  basketSrv: BasketService= inject(BasketService);
  items$ = this.GetBasket();
  basket: { gift: GiftModel; quantity: number }[] = [];
  bas:Order[]=[];

ngOnInit(){
  this.items$ = this.GetBasket();
}
 
  GetBasket() {
    this.basketSrv.GetBasket().subscribe(res => {
    this.bas = res; 
    this.basket = [];
     for(let order of this.bas){
      if(this.basket.find(i=>i.gift.id==order.gift?.id)){
        this.basket.find(i=>i.gift.id==order.gift?.id)!.quantity+=1;
      }
      else{
        this.basket.push({gift:order.gift!,quantity:1});
      }
     }} );
     return this.basket;
  }
  delete(giftId: number) {
    this.basketSrv.RemoveItemFromBasket(giftId).subscribe(res => {
      this.items$ = this.GetBasket();
    });
  }
  confirm() {
    this.basketSrv.ConfirmBasket().subscribe(res => {
      if (res) {
        this.items$ = this.GetBasket();
        if( this.basket.length==0){
          alert("ההזמנה אושרה בהצלחה!");
          window.location.href = '/home';
        }
      }
    });
}
}
