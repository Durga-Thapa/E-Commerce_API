import express from "express"
import mongoose from "mongoose"
import dotenv from 'dotenv'
import connectDB from "./config/connect.js"
import userRoutes from './routes/userRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'

dotenv.config()
const app =express()
const port =process.env.PORT || 8000
connectDB()


app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/uploads', express.static('uploads'));


app.use('/users', userRoutes)
app.use('/products', productRoutes)
app.use('/orders', orderRoutes)

app.listen(port, ()=>{
    console.log(`Server is running at port ${port}`)
})
