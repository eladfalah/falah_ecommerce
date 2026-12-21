import mongoose, { Schema, model } from "mongoose";

const storeSchema = new Schema({
    name: { type: String, required: true },
    maimAdminId: { type: String, required: true },
    subAdminsId: { type: [String], required: false },
}, { timestamps: true });

export const StoreModel = model('Store', storeSchema); 
