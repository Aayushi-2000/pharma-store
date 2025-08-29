import express from 'express'; 
import'dotenv/config'
// import NumberRouter from './src/routers/NumberRouter.js';
import {configureDb} from './src/configs/DbConfig.js';
import employeeRouter from './src/routers/EmployeeRouter.js';
import adminRouter from './src/routers/AdminRouter.js';
import cors from "cors"
const app= express() 
configureDb()
app.use(cors());
 app.use(express.json())
 app.use(adminRouter)
//  app.use(NumberRouter)
 app.use(employeeRouter)

app.get("/",(request,response)=>{   
    response.send("welcome");
})

app.listen(process.env.SERVER_PORT,()=>{
          console.log(`server is running at ${process.env.SERVER_PORT}`);
         })
