import { z } from "zod";
import { objectId } from "./commn.ts";
const cardCompanySchema = z.enum(["visa", "mastercard"]);
export type CardCompany = z.infer<typeof cardCompanySchema>;
export const isLuhnValid=(digits: string): boolean=> {
  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}
export const CreditCard = z.object({
    name:z.string().trim().min(2, "Name must be at least 2 chars"),
    holderId:
    z.string().trim().regex(/^\d{9}$/, {  error: "length of id number is wrong",}).refine((id) => isLuhnValid(id)

    , { error: "id number is not valid" })
    ,
    cardNum:z.string().trim().regex(/^\d{16}$/, {  error: "length of card number is wrong",}).refine((num) => isLuhnValid(num)
    , { error: "card number is not valid" }),
    expiryDate:z.string()
  .trim()
  .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Wrong expiry date format (MM/YY)")
  .refine((val) => {
    const [monthStr, yearStr] = val.split("/");
    const month = Number(monthStr);
    const year = 2000 + Number(yearStr);

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    return !(year < currentYear || (year === currentYear && month < currentMonth)||year > currentYear + 20)
  }, "The card's expiration date is invalid or has already passed."),
    cvv:z.string().trim().regex(/^\d{3}$/, { message: "CVV must be 3 digits" }),
    cardCompany:cardCompanySchema
    
})

export const createCardSchema = CreditCard;
export const updateCardSchema = CreditCard.partial().refine((data) => Object.keys(data).length > 0, { error: "Nothing to update" });



