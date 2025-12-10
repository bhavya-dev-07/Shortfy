import Joi from "joi";

export const validateUrl = Joi.object({
    originalUrl: Joi.string().uri().required(),
    customAlias: Joi.string()
});