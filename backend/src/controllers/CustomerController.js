import { StatusCodes } from "http-status-codes";
import { customerModel } from "../models/customer.js";
import bcrypt from "bcrypt"
import 'dotenv/config';
import jwt from 'jsonwebtoken'

export async function save(request, response) {
   try {
      request.body['password'] = bcrypt.hashSync(request.body.password, 12)
      const customer = new customerModel(request.body)
      const savedCustomer = await customer.save()
      response.status(StatusCodes.CREATED).json(savedCustomer);
   } catch (error) {
      console.log(error)
      response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "somthing went wrong" })
   }
}

export async function login(request, response) {
   try {
      const customer = await customerModel.findOne({ phone: request.body.phone })
      if (customer) {
         if (bcrypt.compareSync(request.body.password, customer.password)) {
            const token = jwt.sign({ customerId: customer._id }, process.env.CUSTOMER_PRIVATE_KEY)
            response.status(StatusCodes.OK).json({ token })
         }
         else {
            response.status(StatusCodes.BAD_REQUEST).json({ message: "invalid password" })
         }
      } else {
         response.status(StatusCodes.BAD_REQUEST).json({ message: "invalid phoneNo." })
      }

   } catch (error) {
      console.log(error)
      response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Something went wrong' })
   }
}

export async function fetchAll(request, response) {
   try {
      const customers = await customerModel.find()
      response.status(StatusCodes.OK).json(customers)
   } catch (error) {
      console.log(error)
      response.status(StatusCodes.NOT_FOUND).json({ message: 'Error in fetching cutomer' })
   }
}
export async function fetchById(request, response) {
   try {
      const customer = await customerModel.findById(request.params.id)
      // console.log(request.params.id);
      response.status(StatusCodes.OK).json(customer)

   } catch (error) {
      console.log(error)
      response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Error in fetching cutomer' })
   }
}