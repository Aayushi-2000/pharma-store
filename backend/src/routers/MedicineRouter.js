import express from "express"
import { fetchAll, fetchById, fetchByNamePattern, getImage, save, saveImage } from "../controllers/MedicineController.js"
import { uploadFile } from "../middleware/UploadFile.js"

const medicineRouter=express.Router()

medicineRouter.post("/Medicines",save)
medicineRouter.get("/Medicines",fetchAll)
medicineRouter.get("/Medicines/:id",fetchById)
medicineRouter.get("/Medicines/pattern/:name",fetchByNamePattern)
medicineRouter.post("/Medicines/upload/api/image/:id",uploadFile,saveImage)
medicineRouter.get("/Medicines/images/fetch/:name",getImage)
export default medicineRouter