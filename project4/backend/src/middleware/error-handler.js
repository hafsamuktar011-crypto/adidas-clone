import {StatusCodes} from 'http-status-codes'

export const errorHandler=(err,req,res,next)=>{

    const customError={
        statuscode:err.statuscode,
        message:err.message
    }
    return res.status(customError.statuscode).json(customError.message)
}


