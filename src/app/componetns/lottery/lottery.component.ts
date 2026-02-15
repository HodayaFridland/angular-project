import { Component, inject } from '@angular/core';
import { LotteryService } from '../../services/lottery.service';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { PanelModule } from 'primeng/panel';
import { FieldsetModule } from 'primeng/fieldset';
import { ChipModule } from 'primeng/chip';
import { ToastModule } from 'primeng/toast';
@Component({
  selector: 'app-lottery',
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    TableModule,
    PanelModule,
    FieldsetModule,
    ChipModule,
    ToastModule
  ],
  templateUrl: './lottery.component.html',
  styleUrl: './lottery.component.scss'
})
export class LotteryComponent {
lotterySrv=inject(LotteryService);
sum$=this.lotterySrv.getTotalIncome();
gifts$=this.lotterySrv.getGiftsWhithOutWinners();

  lottery(giftId: number) {
    this.lotterySrv.lottery(giftId).subscribe({
      next: (response) => {
        console.log('ההגרלה בוצעה בהצלחה!', response);
        this.gifts$ = this.lotterySrv.getGiftsWhithOutWinners();
      },
      error: (err) => {
        console.error('משהו השתבש בהגרלה:', err);
      }
    });
  }
  }
    
