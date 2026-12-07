import express from 'express'
import { registerUserSchema } from './user.validation.js'
import { loginUserSchema } from './user.validation.js'
import { updateUserSchema } from './user.validation.js'

import { validate } from '../../middleware/validation.js'

export const userRoutes=express.Router()

userRoutes.post('/register',validate(registerUserSchema))