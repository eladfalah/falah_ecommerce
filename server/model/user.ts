import mongoose, { Schema, model } from "mongoose";
import {ProdactModel} from "./prodact.ts"
const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
   // cart: { type: [ProdactModel], required: false },

}, { timestamps: true });

export const UserModel = model('User', userSchema); 
