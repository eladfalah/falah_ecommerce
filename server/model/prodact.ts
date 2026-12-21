import mongoose, { Schema, model } from "mongoose";


const prodactSchema = new Schema({
    name: { type: String, required: true },
    storeId: { type: String, required: true },
    quantity: { type: Number, required: true },
}, { timestamps: true });

export const ProdactModel = model('Store', prodactSchema); 
