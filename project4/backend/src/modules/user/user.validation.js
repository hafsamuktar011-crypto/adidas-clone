import Joi from 'joi';

// User registration validation
export const registerUserSchema = Joi.object({
    first_name: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            'string.empty': 'First name is required',
            'string.min': 'First name must be at least 2 characters',
            'string.max': 'First name cannot exceed 50 characters'
        }),

    last_name: Joi.string()
        .min(2)
        .max(50)
        .required(),

    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.email': 'Please provide a valid email address',
            'string.empty': 'Email is required'
        }),

    password: Joi.string()
        .min(8)
        .max(30)
        .required()
        .messages({
            'string.min': 'Password must be at least 8 characters',
            'string.max': 'Password cannot exceed 30 characters'
        })
});

// User login validation
export const loginUserSchema = Joi.object({
    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .required()
});

// Update user validation
export const updateUserSchema = Joi.object({
    first_name: Joi.string()
        .min(2)
        .max(50),

    last_name: Joi.string()
        .min(2)
        .max(50),

    email: Joi.string()
        .email()
});