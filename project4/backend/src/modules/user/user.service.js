import express from 'express'
import jwt from 'jsonwebtoken'
import Body from './../../../../frontend/src/Body';
import { statuscode } from 'http-status-codes';

export const registerUserService=aync(userData)=>{

    try{
        const {first_name,second_name,password}=userData
 
        const [existedUser]=await db.excute('SELECT id FROM users WHERE email=?',
            [email])

            if (existedUser.length>0){
                res.status(statuscode).json(statuscode.message)
            }


        res.status(StatusCodes.CREATED).json({
      success: true,
      message: 'User registered successfully.',
      user: newUser,
    });
    }catch(error){
        next(error)
    }
}