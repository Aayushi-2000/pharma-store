import express from "express";
import { fetchAll, fetchById, login, save } from "../controllers/CustomerController.js";

const customerRouter= express.Router();

customerRouter.post("/customers",save)
customerRouter.post("/customers/login",login)
customerRouter.get("/customers",fetchAll);
customerRouter.get("/customers/fetch/:id",fetchById)

export default customerRouter