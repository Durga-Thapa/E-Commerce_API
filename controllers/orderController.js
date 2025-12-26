import mongoose from "mongoose";
import { Product } from "../models/productModel.js";

export const createOrder= async(req, res)=>{
try {
    const userId=req.user.id;
    const {
        items, paymentMethod, shippingAddress}=req.body
    let totalAmount=0;
    const orderItems=[]

    // check stock and calculate total

    for(const item of items){
        const product = await Product.findById(item.product)

        if(!product){
            return res.status(404).json({message:"product not found"})
        }
        if(product.stock<item.quantity){
            return res.status(
               { message:`${product.name} out of stock`}
            )

            totalAmount += product.price*item.quantity

            orderItems.push({
                product:product._id,
                quantity:item.quantity,
                price:product.price
            })

            // decrease stock 

            product.stock-= item.quantity
            await product.save();
        }

        //create product 
        const order = await Order.create({
      orderNumber: `ORD-${Date.now()}`,
      user: userId,
      items: orderItems,
      totalAmount,
      paymentMethod,
      shippingAddress,
      orderStatus: "pending"
    });
      res.status(201).json({
      message: "Order created successfully",
      order
      })

    }
} catch (error) {
    res.status(500).json({
      message: error.message
    });
}
}
