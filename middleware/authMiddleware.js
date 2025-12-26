import { verifyToken } from "../utils/jwtUtils.js";
import { getTokenFromHeader } from "../utils/authHeader.js";
import {ROLEs} from "../utils/constants.js";

// Authenticate user

export const authenticate=(req, res,next)=>{
    try {
        const token=getTokenFromHeader(req)

        if(!token){
            return res.status(401).json({message:"Access token missing"})
        }

        // console.log(token,"Token")

        const decoded=verifyToken(token);

        if(!decoded){
            return res.status(401).json({message:'invalid'})
        }

        // attach user data to request 
        req.user={
            id:decoded.id,
            role:decoded.role
        }
        next();
    } catch (error) {
        return res.status(401).json({message:"invalid or expired token"})
    }
}

// Role based authorization

export const authorize=(...allowedRoles)=>{
    return (req, res, next)=>{
        if(!req.user){
            return res.status(401).json({message:"Unauthorized"})
        }
        
        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({message:"forbidden"})
        }
        next()
    }
}

