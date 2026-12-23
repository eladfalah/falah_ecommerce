
import { z } from "zod";
import { objectId } from "./commn.ts";
const cardCompanySchema = z.enum(["visa", "mastercard"]);
export type CardCompany = z.infer<typeof cardCompanySchema>;
const name = z.string().trim().min(2, "Name must be at least 2 chars");
const holderId = z.string().trim().regex(/^\d{9}$/, {  message: "length of id number is wrong",}).refine((id) => 
{
 
    let sum = 0;
    for (let i = 0; i < id.length; i++) {
        const incNum = Number(id[i]) * ((i % 2) + 1);  
        sum += (incNum > 9) ? incNum - 9 : incNum;  
    }
    return (sum % 10 === 0);
}
    , { message: "id number i not valid" });

const cardNum = z.string().trim().regex(/^\d{16}$/, {  message: "length of card number is wrong",}).refine((num) => 
{
   
    let sum = 0;
    let sd = false;

    
    for (let i = num.length - 1; i >= 0; i--) {
        let Num = parseInt(num[i], 10);

        if (sd) {
            Num *= 2;
            if (Num > 9) {
                Num -= 9; 
            }
        }

        sum += Num;
        sd = !sd; 
    }

    
    return sum % 10 === 0;
}
    , { message: "card number i not valid" });
   const expiryDate = z.string()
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
  }, "The card's expiration year is invalid or has already passed.");
const cvv = z.string().trim().length(3, {  message: "length of cvv number is wrong",})
export const createCardSchema = z.object(
{
    name,
    holderId,
    cardNum,
    expiryDate,
    cvv,
    cardCompany:cardCompanySchema
    
}

);
export const updateCardSchema = z.object(
{
    name,
    holderId,
    cardNum,
    expiryDate,
    cvv,
    cardCompany:cardCompanySchema
    
}

)
.partial().
    refine((data) => Object.keys(data).length > 0, { error: "Nothing to update" });
;

export const CreditCard = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 chars"),
    holderId:z.string(),
    cardNum:z.string(),
    createAt:z.string(),
    expiryDate:z.string(),
    cvv:z.string()
    
})

