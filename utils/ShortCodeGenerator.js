import crypto from 'crypto';
import urlModel from '../models/url.model.js';

const ALPHABETS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'

export const generateShortCode = (length = 8) => {
    let shortCode = "";
    for(let i=0; i<length; i++){
        const index = crypto.randomInt(0, ALPHABETS.length);
        shortCode += ALPHABETS[index];
    }

    return shortCode;
}

export const generateUniqueShortCode = async(length=8, maxAttempt = 5)=> {
    for(let i=0; i<maxAttempt; i++){
        const code = generateShortCode(length);

        const checkCode = await urlModel.findOne({code});

        if(!checkCode){
            return code;
        }
    }

    throw new Error("Enable to generate unique short code");
}

