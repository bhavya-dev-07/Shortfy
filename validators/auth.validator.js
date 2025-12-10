import Joi from 'joi';

export const userRegisterSchema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    role: Joi.string().valid("user", "admin").required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(15).required()
});

export const userLoginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(15).required()
});