
import {StatusCodes} from 'http-status-codes'
import { uploadFile } from '../middleware/UploadFile.js'
import { medicineModel } from '../models/Medicine.js'
import { MedicineImage } from '../models/MedicineImage.js'
import path from 'path';
import { readdir } from 'fs';
import 'dotenv/config';

const dirname=path.resolve();

export async function save(request,response){
try {
         request.body['mfgOn']=new Date(request.body.mfgOn)
     request.body['expiryDate']=new Date(request.body.expiryDate)
    const Medicine= new medicineModel(request.body)
         const SavedMedicine=await Medicine.save()
         response.status(StatusCodes.CREATED).json(SavedMedicine)   
} catch (error) {
     response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:"Something went wrong"})
}                                                
}

export async function fetchAll(request,response){
    try {
        const medicines=await medicineModel.find()
         response.status(StatusCodes.OK).json(medicines)
    } catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:"Something went wrong"})
    }
}

export async function fetchById(request,response){
    try {
        const Medicine= await medicineModel.findById(request.params.id)
        // console.log(request.params.id)
        Medicine?response.status(StatusCodes.OK).json(Medicine):response.status(StatusCodes.NOT_FOUND).json({message:'Medicine not found'})
        
    } catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:"Something went wrong"})
    }
}

export async function  fetchByNamePattern(request,response){
    try { 
        const Medicines = await medicineModel.find({name:{$regex:request.params.name + '.*'}})
        response.status(StatusCodes.OK).json(Medicines)
    } catch (error) {
        console.log(error)
        response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:'Something went wrong'})
    }
}

export async function saveImage(request,response){
     try { 
        const medicineImage= new MedicineImage({medicineId:request.params.id,image:request.file.filename})
        const SavedMedicineImage=await medicineImage.save()
        response.status(StatusCodes.OK).json(SavedMedicineImage)
        
     } catch (error) {
         console.log(error);
         response.status(StatusCodes.INTERNAL_SERVER_ERROR).json()
     }
} 


export async function getImage(request,response){
    try {
        const fileName = request.params.name;
        const directoryPath= dirname+'/src/resources/uploads/medicines/'
        response.download(directoryPath+fileName,fileName,(error)=>{
            if(error){
                response.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
                   message:"Could not download the file"+error, 
                })
            }
        })
    } catch (error) {
        console.log(error);
        response.status(StatusCodes.INTERNAL_SERVER_ERROR).json()
    }
}