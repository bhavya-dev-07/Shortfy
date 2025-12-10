import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    passwordHash: {type: String, required: true,},
    role: {type: String, enum: ['user','admin'], required: true},
    plan: {type: String, default: 'FREE'},
    isBlocked: {type: Boolean, default: false},
});

export default mongoose.model('Users', userSchema);