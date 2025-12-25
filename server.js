import express from "express"
import mongoose from "mongoose"
import dotenv from 'dotenv'
import connectDB from "./config/connect.js"

dotenv.config()
const app =express()
const port =process.env.PORT || 8000
connectDB()

app.listen(port, ()=>{
    console.log(`Server is running at port ${port}`)
})
