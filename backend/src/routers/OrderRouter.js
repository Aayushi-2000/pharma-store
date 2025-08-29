import express from 'express'
import { fetchByCustomerId, placeOrder } from '../controllers/OrderController.js'

const orderRouter=express.Router()

orderRouter.post("/orders",placeOrder)
orderRouter.get("/orders/customer/:cutomerId",fetchByCustomerId)

export default orderRouter