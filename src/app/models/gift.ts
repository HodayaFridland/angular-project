import { User, UserRead } from "./user";

export class GiftModel{
    id!: number;
    giftName!: string;
    descriptoin?: string;
    imageUrl?: string;
    numofpurchases?: number;
    price!: number;
    categoryName!: string;
    donorId!: number;
    winnerId?: number;
}
export class GiftWithWinner
{
    id!: number;
    giftname!: string;
    price!: number;
    imageUrl?: string;
    winner!:UserRead;
}