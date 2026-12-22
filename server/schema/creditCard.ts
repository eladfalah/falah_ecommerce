
import { z } from "zod";
import { objectId } from "./commn.ts";
export const CardCompany = z.enum(["Visa", "Mastercard"]).optional().transform((v) => (v === undefined ? undefined : v === "Visa"));

export const CreditCard = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 chars"),
    holderId:z.string(),
    cardNum:z.string(),
    createAt:z.string(),
    expiryDate:z.string(),
    cvv:z.string()
    
})

