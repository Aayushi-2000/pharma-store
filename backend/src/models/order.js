import mongoose  from "mongoose";

const orderSchema= new mongoose.Schema({
    customerId:{type:mongoose.Schema.Types.ObjectId,ref:"customer"},
    medicineId:{type:mongoose.Schema.Types.ObjectId,ref:"medicine"},
    date:{type:Date,required:true},
    qty:{type:Number,required:true}
    
})

export const orderModel=mongoose.model("order",orderSchema)