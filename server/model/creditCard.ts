import mongoose, { Schema, model } from "mongoose";

const creditCardSchema = new Schema({
    holderId: { type: String, required: true },
    cardNum: { type: String, required: true },
    createAt: { type: String, required: true },
    expiryDate: { type: String, required: true },
    cvv: { type: String, required: true },

    userId: { type: Schema.Types.ObjectId, required: true },
}, { timestamps: true });

export const CreditCardModel = model('Task', creditCardSchema); 
