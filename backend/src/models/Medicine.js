import mongoose from "mongoose";
 
const medicineSchema= new mongoose.Schema({
     name:{type:String,required:true},
     qty:{type:Number,required:true},
     price:{type:Number,required:true},
     mfgOn:{type:Date,required:true},
     expiryDate:{type:Date,required:true}
})
export const medicineModel=mongoose.model("medicine",medicineSchema)