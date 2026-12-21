import { z } from "zod";



export const store = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 chars"),
    storeId:z.string(),
    quantity:z.int(),
    addedAt:z.string()
})

