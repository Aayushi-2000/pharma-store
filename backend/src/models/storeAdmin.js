import mongoose from "mongoose";

const storeAdminSchema= new mongoose.Schema({
    name:{type:String,required:true},
    phone:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    email:{type:String,required:true}
});
export const StoreAdmin = mongoose.model('storeadmin',storeAdminSchema)