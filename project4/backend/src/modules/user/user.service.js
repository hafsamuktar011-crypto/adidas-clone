import express from 'express'
import { db } from '../../db/db.js';
import jwt from 'jsonwebtoken'
import { Statuscode } from 'http-status-codes';

export const registerUserService=async(userData)=>{

    try{
        const {first_name,second_name,email,password}=userData
        const userEmail=userData.email || process.env.DUMMY_EMAIL
 
        const [existedUser]=await db.excute('SELECT id FROM users WHERE email=?',
            [email])

            if (existedUser.length>0){
              const error = new Error('User already exists.');
              error.statusCode = StatusCodes.CONFLICT;
              throw error;
            }


       
    
}catch(error){
        next(error)
    }
}