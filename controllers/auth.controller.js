import bcrypt from 'bcrypt';
import userModel from "../models/user.model.js";
import { signAccessToken, signRefreshToken } from '../utils/jwt.js';

export const SignUpUser = async(req, res) => {
    try{

        const checkuser = await userModel.findOne({email: req.body.email});
        if(checkuser){
            return res.status(400).json({message: "user already exist"});
        }
        
        const passwordHash = await bcrypt.hash(req.body.password, 10);

        const user = new userModel({
            name: req.body.name,
            role: req.body.role,
            email: req.body.email,
            passwordHash: passwordHash
        });

       await user.save();

        return res.status(201).json({message: "user registered succesfully"});
    }

    catch(e){
        console.log(`${e.message}`);
        return res.status(500).json({message: "internal server error"});
        
    }
}

export const loginController = async(req, res)=>{
    try{
        const {email, password} = req.body;
        const checkuser = await userModel.findOne({email});



        if(!checkuser){
            return res.status(404).json({message: "user not found"});
        }

        const checkPassword = await bcrypt.compare(password, checkuser.passwordHash);

        if(!checkPassword){
            return res.status(400).json({message: "Incorrect Password"});
        }

        return res.status(200).json({message: "Logged In Successfully", access_token: signAccessToken(checkuser), refresh_token: signRefreshToken(checkuser)});
    }
    catch(e){
        console.log(`error: ${e.message}`);
        return res.status(500).json({message: "Internal Server Error"});
    }
}