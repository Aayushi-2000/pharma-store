import express from 'express'; 
import{add,sum,getFactorial} from "../controlers/NumberControler.js"

const NumberRouter=express.Router()

NumberRouter.get('/sum/:x/:y',sum);
NumberRouter.get('/add',add);
NumberRouter.get('/factorial/:n',getFactorial);


export default NumberRouter;