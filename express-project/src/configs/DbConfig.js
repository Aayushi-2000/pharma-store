import mongoose from "mongoose";
import 'dotenv/config';


 export async function configureDb(){
//    mongoose.connect(process.env.DB_URL);
//     const conn= mongoose.connection;
//     conn.on('error',()=>{
//         console.log('Error in db connection');
//     });
//     conn.once('connected',()=>{
//         console.log('Db Connection !');
//     })
   try {
       await mongoose.connect(process.env.DB_URL)
       console.log("db connected")
   } catch (error) {
    console.log(error)
   }
 }
