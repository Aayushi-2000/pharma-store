import { StatusCodes } from 'http-status-codes'
import { medicineModel } from "../models/Medicine.js";
import { orderModel } from "../models/order.js";



export async function placeOrder(request, response) {
    try {
        // request.body['date']=new Date(request.body.date)
        var date = new Date(request.body.date)
        // delete request.body['medicines']
        request.body.medicines.forEach(async (medicine) => {
            var medicineId = medicine.medicineId;
            var qty = medicine.qty
           var data = { customerId: request.body.customerId, medicineId, qty, date }
            const order = new orderModel(data)
            await order.save()
            const savedmedicine = await medicineModel.findById(order.medicineId)
            const newQty = savedmedicine.qty - order.qty;
            await medicineModel.findByIdAndUpdate(order.medicineId, { $set: { qty: newQty } })
        });
        response.status(StatusCodes.CREATED).json()
        // const order =new orderModel(request.body)
        // const savedOrder =await order.save();

    } catch (error) {
        console.log(error);
        response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Error in creating order" })
    }
}

export async function fetchByCustomerId(request, response) {
    try {
        const orders = await orderModel.find({ customerId: request.params.id })
        response.status(StatusCodes.OK).json(orders)
    } catch (error) {
        response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Error in fetching order" })
    }
}