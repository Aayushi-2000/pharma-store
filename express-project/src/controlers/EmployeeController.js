import {StatusCodes} from 'http-status-codes';
import{EmployeeModel} from "../models/EmployeeModel.js";

export  async function saveEmployee(request,response){
    try {
         const employee =new EmployeeModel(request.body);
         const savedEmployee= await employee.save();//agrigate
         response.status(StatusCodes.CREATED).json(savedEmployee);
    } 
    catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({message:'something went wrong....'})
    }
}
export  async function fetchAllEmployees(request,response){
    try {
         const employees= await EmployeeModel.find()
        //  console.log(employees);
        //  .select({$and:[{phone:99954},{name:"kukku"}]});
         response.status(StatusCodes.CREATED).json(employees);
    } 
    catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({message:'something went wrong....'});
    }
}

export  async function fetchAllEmployeesByEmpId(request,response){
    try {
         const employees= await EmployeeModel.findOne({empId:request.params.empId})
         if( employees){
            response.status(StatusCodes.OK).json(employees);
         }   
       else{
          response.status(StatusCodes.NOT_FOUND)
          .json({message:'employee not found'})
       }
    } 
    catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({message:'something went wrong....'});
    }
}
export  async function fetchAllEmployeesByPhone(request,response){
    try {
         const employees= await EmployeeModel.findOne({name:request.params.name})
         if( employees){
            response.status(StatusCodes.OK).json(employees);
         }
       else{
          response.status(StatusCodes.NOT_FOUND)
          .json({message:'employee not found'})
       }
    } 
    catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({message:'something went wrong....'});
    }
}
export  async function fetchAllEmployeesById(request,response){
    try {
         const employees= await EmployeeModel.findById(request.params.Id);
         if( employees){
            response.status(StatusCodes.OK).json(employees);
         }
       else{
          response.status(StatusCodes.NOT_FOUND)
          .json({message:'employee not found'})
       }
    } 
    catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({message:'something went wrong....'});
    }
} 
export  async function deleteEmployees(request,response){
    try {
         const employees= await EmployeeModel.findByIdAndDelete(request.params.Id);
            response.status(StatusCodes.OK).json(employees);
         } 
    catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({message:'something went wrong....'});
    }
}
export  async function updateEmployees(request,response){
    try {
         const employees= await EmployeeModel.findByIdAndUpdate(request.params.Id,request.body);
            response.status(StatusCodes.OK).json(employees);
          } 
    catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({message:'something went wrong....'});
    }
} 