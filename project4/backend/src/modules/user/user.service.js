import express from 'express'
import Body from './../../../../frontend/src/Body';

export const registerUser=aync(req,res)=>{
    try{
        const userData=req.Body


        res.status(StatusCodes.CREATED).json({
      success: true,
      message: 'User registered successfully.',
      user: newUser,
    });
    }catch(error){
        next(error)
    }
}