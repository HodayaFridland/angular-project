import { Component, inject } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { Observable } from 'rxjs';
import { Order } from '../../models/order';
import { GiftModel, GiftWithWinner } from '../../models/gift';
import { User } from '../../models/user';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TabViewModule } from 'primeng/tabview';
import { DialogModule } from 'primeng/dialog';
@Component({
  selector: 'app-order',
  imports: [CommonModule, TabViewModule,TableModule,ButtonModule,DialogModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {
orderSrv:OrderService=inject(OrderService);
giftDesc$=this.orderSrv.getGiftsDesc(); 
giftPopular$=this.orderSrv.getGiftsPopular();
purchasers$=this.orderSrv.getpurchasers();
getWinners$=this.orderSrv.getGiftsWithWinners();
displayOrdersDialog: boolean = false;
selectedGiftName: string = '';
ordersForSelectedGift: Order[] = [];
giftsDisplay$: Observable<any> = this.giftDesc$; 
selectedGiftId: number | null = null;

getOrders(giftId:number){
 return this.orderSrv.getOrders(giftId)
}
 getOrdersByGiftId(giftId:number):Observable<Order[]>{
    return this.orderSrv.getGiftById(giftId);
  }

setSort(type: string) {
    if (type === 'price') {
      this.giftsDisplay$ = this.giftDesc$;
    } else {
      this.giftsDisplay$ = this.giftPopular$;
    }
  }
 
  viewOrders(gift: any) {
    this.selectedGiftName = gift.giftName;
    this.orderSrv.getGiftById(gift.id).subscribe((res: Order[]) => {
      this.ordersForSelectedGift = res;
      this.displayOrdersDialog = true;
    });
  }

}
