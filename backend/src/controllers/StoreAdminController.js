import { StatusCodes } from "http-status-codes";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import 'dotenv/config';
import {StoreAdmin} from '../models/storeAdmin.js'

export async function save(request,response){
try {
     request.body['password']=bcrypt.hashSync(request.body.password,10)
     const admin=new StoreAdmin(request.body);
     const savedAdmin= await admin.save();
     response.status(StatusCodes.CREATED).json(savedAdmin);
    
} catch (error) {
    console.log(error)
    response.status(StatusCodes.INTERNAL_SERVER_ERROR)
    .json({massage:'something went wrong....'})
}
}
 
export async function login(request,response){
    try {
        const admin =await StoreAdmin.findOne({phone:request.body.phone})
        if(admin){
            if(bcrypt.compareSync(request.body.password,admin.password)){
                const token=jwt.sign({adminId:admin._id},process.env.ADMIN_PRIVATE_KEY);
                response.status(StatusCodes.OK).json(token)
            }
            else{
                response.status(StatusCodes.BAD_REQUEST).json({message:"invalid password"})
            }
        }
        else{
            response.status(StatusCodes.BAD_REQUEST).json({message:"invalid phone"})
        }
    } catch (error) {
        console.log(error)
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({massage:'something went wrong....'})
    }
}
