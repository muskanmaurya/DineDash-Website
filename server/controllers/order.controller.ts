import { Request, Response } from "express";
import { Restaurant } from "../models/restaurant.model";
import { Order } from "../models/order.model";
import Stripe from "stripe";

const stripe =new Stripe(process.env.STRIPE_SECRET_KEY!);

type CheckoutSessionRequest={
    cartItems:{
        menuId:string;
        name:string;
        image:string;
        price:number;
        quantity:number;
    }[];
    deliveryDetails:{
        name:string;
        email:string;
        address:string;
        city:string;

    };
    restaurantId:string;
}
export const getOrders =async (req:Request,res:Response):Promise<any>=>{
    try{
        const orders=await Order.find({user:req.id}).populate("user").populate("restaurant");

        return res.status(200).json({
            success:true,
            orders,
        });

    }catch(error){
        console.log("error in getOrders ordercontroller",error);
        return res.status(500).json({success:false,message:"Internal server error"})
    }
}

export const createCheckoutSession=async(
    req:Request,
    res:Response
):Promise<any>=>{
    try{
        const checkoutSessionRequest:CheckoutSessionRequest=req.body;

        const restaurant =await Restaurant.findById(
            checkoutSessionRequest.restaurantId
        ).populate("menus");

        if(!restaurant){
            return res.status(404).json({
                success:false,
                message:"Restaurant not found",
            })
        }

        const order:any=new Order({
            restaurant:restaurant._id,
            user:req.id,
            deliveryDetails:checkoutSessionRequest.deliveryDetails,
            cartItems:checkoutSessionRequest.cartItems,
            status:"pending",
        })

        const menuItems=restaurant.menus;
        // const lineItems=createLineItems(checkoutSessionRequest,menuItems);

        const session=await stripe.checkout.sessions.create({
            payment_method_types:["card"],
            shipping_address_collection:{
                allowed_countries:["GB","US","CA"],
            },
            // line_items:lineItems,
    mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/order/status`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`,
      metadata: {
        orderId: order._id.toString(),
        images: JSON.stringify(menuItems.map((item: any) => item.image)),
      },
    });

    if (!session.url) {
      return res
        .status(400)
        .json({ success: false, message: "Error while creating session" });
    }

    await order.save();

    return res.status(200).json({
      session,
    });
  } catch (error) {
    console.log("error in createchekoutsession ordercontroller", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const stripeWebHook=async(req:Request,res:Response):Promise<any>=>{
    let event;
    try{
        const signature=req.headers["stripe-signature"];

        //construct the payload string for verification
        const payloadstring=JSON.stringify(req.body,null,2);
        const secret=process.env.WEBHOOK_ENDPOINT_SECRET;

        // //generate test header string for evnet construction
        // const header=stripe.webhooks.generateTestHeaderString({
        //     payload:payloadString,
        //     secret,
        // })

        //construct the event using the payload string and header
        // event -stripe.webhooks.constructEvent(payloadstring,Header,secret);




    }catch(error){
        
    }
}