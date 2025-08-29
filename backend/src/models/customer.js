import mongoose from "mongoose";

const customerSchema= new mongoose.Schema({
   name:{type:String,required:true},
   phone:{type:Number,required:true,unique:true},
   age:{type:Number,required:true},
   password:{type:String,required:true},
   email:{type:String,required:true,unique:true}
})
export const customerModel=mongoose.model("customer",customerSchema)