import jwt from "jsonwebtoken"
import {StatusCodes }from "http-status-codes"
import 'dotenv/config';



export function verifyToken(request,response,next){
    const authHeader= request.get('Authorization')
    console.log(authHeader)
    if(authHeader){
        const token=authHeader.split(" ")[1]
      jwt.verify(token,process.env.PRIVATE_KEY,(error,payload)=>{
        if(error){
            response.status(StatusCodes.UNAUTHORIZED)
            .json({massage:'unauthorized'})
        }
        else{
            next()
        }
      })
    }
    else{
        response.status(StatusCodes.UNAUTHORIZED)
        .json({massage:'unauthorized'})
    } 
}