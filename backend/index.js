import express from "express"
import"dotenv/config"
import { configureDb } from "./src/configs/Dbconfig.js"
import StoreAdminRouter from "./src/routers/StoreAdminRouter.js"
import customerRouter from "./src/routers/CustomerRouter.js"
import medicineRouter from "./src/routers/MedicineRouter.js"
import orderRouter from "./src/routers/OrderRouter.js"
import cors from 'cors'
const app=express()
configureDb()

 app.use(express.json())
 app.use(express.urlencoded({extended:true}))
 app.use(cors())
app.use(StoreAdminRouter)
app.use(customerRouter)
app.use(medicineRouter)
app.use(orderRouter)
app.use(medicineRouter)
app.listen(process.env.SERVER_PORT,()=>{
          console.log(`server is running at ${process.env.SERVER_PORT}`);
         })
