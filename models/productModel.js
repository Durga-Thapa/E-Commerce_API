import mongoose from "mongoose";

const productSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:Number,
    description:String,
    productImage:{
        type:String,
    },
    category:String,
    stock:{
        type:Number,
        required:true,
        min:0
    }
},

{timestamps:true}
)

export const Product=mongoose.model("Product", productSchema)