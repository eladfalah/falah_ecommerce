import type { Role } from "../schema/user.ts";
import type { Types } from "mongoose"
import type {CardCompany} from "../schema/creditCard.ts"
export type User = {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    role: Role;
    
}

export type CreditCard = {
  holderId: string;
  name: string;
  cardNum: string;
  expiryDate: string;
  cvv?: string;
  company: CardCompany;
};
export type TokenPayload = { userId: string }