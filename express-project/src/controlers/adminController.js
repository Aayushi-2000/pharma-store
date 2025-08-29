  
import { StatusCodes } from "http-status-codes";
import AdminModel from "../models/AdminModel.js";
import  bcrypt from'bcrypt';
import  jwt from "jsonwebtoken";
import 'dotenv/config'


export async function saveAdmin(request,response){
      try {
            const encryptedPassword =bcrypt.hashSync(request.body.password,12)
             request.body['password']=encryptedPassword;
             const admin =new AdminModel(request.body) ;
             const saveAdmin=await admin.save(); 
             response.status(StatusCodes.CREATED).json(saveAdmin);
 } 
 catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({massage:'something went wrong....'})
      }
}
export async function login(request,response){
      try {
          const admin=await AdminModel.findOne({phone:request.body.phone})
          if(admin){
            if(bcrypt.compareSync(request.body.password,admin.password)){
                   const token =jwt.sign({adminId:admin._id},process.env.PRIVATE_KEY);
                   response.status(StatusCodes.OK).json({token})
            }
            else{
                response.status(StatusCodes.BAD_REQUEST).json({message:'Invalid password'})
            }
          }
          else{
            response.status(StatusCodes.BAD_REQUEST)
            .json({message:'Invalid phone value'})
          }
 }  
 catch (error) {
  console.log(error)
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({massage:'something went wrong....'})
      }
}