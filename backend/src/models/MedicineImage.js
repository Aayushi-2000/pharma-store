import mongoose from "mongoose";


const medicineImageSchema = new mongoose.Schema({
    medicineId: { type: mongoose.Schema.Types.ObjectId, ref: 'medicine' },
    image: { type: String, required: true }
})

export  const MedicineImage=mongoose.model('medicineimage',medicineImageSchema)