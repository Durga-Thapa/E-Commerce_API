
import {User} from '../models/userModel.js'
import bcrypt from 'bcrypt'
import { generateToken } from '../utils/jwtUtils.js'

// Register
export const createUser=async(req,res)=>{
   try {
    const {name, email, password}=req.body

    //check if user already exists
    const existingUser=await User.findOne({email})
    if(existingUser){
        return res.status(409).json({message:"User already exists"})
    }

    //Hash password before saving
    const hashedPassword=await bcrypt.hash(password, 10);

    const user =await User.create({
        name,
        email,
        password:hashedPassword,
        profileImage:req.file?.path,
        role:"user"
    })

    //Generate JWT 
    const token=generateToken({
        id:user._id,
        role:user.role
    })
    res.status(201).json({message:"user Created successfully", token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
            profileImage:user.profileImage

        }
    })

   } catch (error) {
    res.status(400).json({message:error.message})
   }
}

// LOgin
export const loginUser=async(req, res)=>{
    try {
        const {email, password}= req.body

        //check if user exists
        const user=await User.findOne({email})
        if(!user){
            return res.status(401).json({message:"Invalid credentials"})
        }

        //compare password
        const isMatch=await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({message:"Invalid credentials"})
        }

        //Generate jwt
        const token=generateToken({id:user._id, role:user.role})

        res.status(200).json({
            message:"Login Successful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                profileImage:user.profileImage
            }
        })
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const getProfile=async(req, res)=>{
    try {
       const user=await User.findById(req.user.id).select("password")
       
       if(!user){
        return res.status(404).json({message:"User not found"})
       }

       res.status(200).json({
        id:user_id,
        name:user.name,
        email:user.email,
        role:user.role,
        profileImage:user.profileImage
       })
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

// get all users

export const getAllUsers=async(req,res)=>{
    try {
        const users=await User.find().select("-password")
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}