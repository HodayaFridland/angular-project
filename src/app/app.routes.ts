import { Routes } from '@angular/router';
import { LoginComponent } from './componetns/login/login.component';
import { RegisterComponent } from './componetns/register/register.component';
import { GiftComponent } from './componetns/gift/gift.component';
import { BasketComponent } from './componetns/basket/basket.component';
import { HomeComponent } from './componetns/home/home.component';
import { DonorComponent } from './componetns/donor/donor.component';
import { OrderComponent } from './componetns/order/order.component';
import { LotteryComponent } from './componetns/lottery/lottery.component';

export const routes: Routes = [{path:'',component:HomeComponent} ,
   {path:'login',component:LoginComponent} ,
   {path:'gift',component:GiftComponent} ,
   {path:'basket',component:BasketComponent},
   {path:'register',component:RegisterComponent},
   {path:'donor',component:DonorComponent},
   {path:'order',component:OrderComponent},
    {path:'lottery',component:LotteryComponent}
];
