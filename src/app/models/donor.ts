import { GiftModel } from "./gift";


export class Donor{
    id?:number;
    donorName!:string;
    email!:string;
    gifts?:GiftModel[];
}