// import { createCheckoutSession, stripeWebHook } from './../controllers/order.controller';
import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated";
import {
    createCheckoutSession,
    getOrders,
    stripeWebHook,
}from "../controllers/order.controller";

const router=express.Router();

export default router;