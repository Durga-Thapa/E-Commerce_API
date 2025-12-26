import mongoose from "mongoose";

const orderSchema=new mongoose.Schema({
    orderNumber:{
        type:String,
        unique:true,
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    items:[{
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Product',
            required:true
        },
        quantity:{
            type:Number,
            required:true,
            min:1
        },
        price:{
            type:Number,
            required:true
        }
    }],
    totalAmount:{
        type:Number,
        required:true
    },
    orderStatus:{
        type:String,
        enum:["pending", "confirmed", "shipped", "delivered", "cancelled"]
    },
    paymentStatus:{
        type:String,
        enum:["pending", "paid", "failed"],
        default:"pending"
    },
    paymentMethod:{
        type:String,
        enum:["cod", 'esewa', "khalti", "card"]
    },
    shippingAddress:{
    street:String,
    city:String,
    phone:String
    }
},
{timestamps:true}
)

export const Order=mongoose.model("Order", orderSchema)