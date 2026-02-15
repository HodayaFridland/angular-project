import { GiftModel } from "./gift";
import { User } from "./user";

export class Order{
    id?: number;
    giftId!: number;
    userId?: number;
    user?:User
    gift?:GiftModel
    isConfirmed: boolean=false;
    quantity: number=1;
}