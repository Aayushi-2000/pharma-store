import express from 'express'
import { login, save } from '../controllers/StoreAdminController.js';

const StoreAdminRouter= express.Router();

StoreAdminRouter.post('/store-admins',save);
StoreAdminRouter.post('/store-admins/login',login)



export default StoreAdminRouter