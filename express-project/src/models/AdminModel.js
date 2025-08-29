import mongoose from "mongoose";


        var adminSchema= new mongoose.Schema({
            name:{type:String,required:true},
            phone:{type:String,required:true},
            email:{type:String,required:true},
            password:{type:String,required:true}
        });

const AdminModel =mongoose.model("admin",adminSchema);
             export default AdminModel;