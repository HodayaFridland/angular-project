import { Order } from "./order";

export class User{
    id?: number;
    name?: string;
    email!: string;
    phone?: string;
    password?: string;
    role?: string;
    orders?: Order[];
}

export class UserCreate{
    name!: string;
    email!: string;
    password!: string;
    phone?: string;
}


export class UserRead{
    id!: string;
    email!: string;
    name!: string;
    phone!: string;
}
    

export interface LoginResponse {
  token: string;
}
