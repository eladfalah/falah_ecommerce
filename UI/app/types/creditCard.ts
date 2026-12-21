export type CardCompany = "Visa" | "Mastercard";

export type CreditCard = {
  _id?: string;
  holderId: string;
  name: string;
  cardNum: string;
  expiryDate: string;
  cvv?: string;
  company: CardCompany;
};