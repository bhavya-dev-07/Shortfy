import express from 'express';
import { loginController, SignUpUser } from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.js';
import { userLoginSchema, userRegisterSchema } from '../validators/auth.validator.js';

const route = express.Router();

route.post('/register', validate(userRegisterSchema), SignUpUser);
route.post('/login', validate(userLoginSchema), loginController);



export default route;