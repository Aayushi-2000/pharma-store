import  express  from "express";
import {updateEmployees,deleteEmployees,fetchAllEmployeesById,fetchAllEmployeesByPhone,fetchAllEmployeesByEmpId,fetchAllEmployees,saveEmployee} from "../controlers/EmployeeController.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const employeeRouter=express.Router();
 
employeeRouter.post('/employees',saveEmployee);
employeeRouter.get('/employees',fetchAllEmployees)
employeeRouter.get('/employees/empId/:empId',fetchAllEmployeesByEmpId)
employeeRouter.get('/employees/name/:name',fetchAllEmployeesByPhone)
employeeRouter.get('/employees/:Id',fetchAllEmployeesById)
employeeRouter.delete('/employees/:Id',deleteEmployees)
employeeRouter.put('/employees/:Id',updateEmployees)
// employeeRouter.post('/employees',verifyToken, saveEmployee);
// employeeRouter.get('/employees',verifyToken,fetchAllEmployees)
// employeeRouter.get('/employees/empId/:empId',verifyToken,fetchAllEmployeesByEmpId)
// employeeRouter.get('/employees/name/:name',verifyToken,fetchAllEmployeesByPhone)
// employeeRouter.get('/employees/:Id',verifyToken,fetchAllEmployeesById)
// employeeRouter.delete('/employees/:Id',verifyToken,deleteEmployees)
// employeeRouter.put('/employees/:Id',verifyToken,updateEmployees)

export default employeeRouter;