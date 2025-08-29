import mongoose from "mongoose";

const employeeSchema =new mongoose.Schema({
    // roll:{type:Number,requred:true},
    // name:{type:String,requred:true},
    // phone:{type:Number,requred:true},
    // email:{type:String,requred:true}
    empId:{type:Number,required:true},
    name:{type:String,required:true},
    salary:{type:Number,required:true},
    phone:{type:String,required:true}

});

 export const EmployeeModel=mongoose.model('employee',employeeSchema)

