import mongoose from "mongoose";

const planSchema = mongoose.Schema({
    name: {type: String, required: true, enum: ['FREE', 'PRO'], unique: true},
    maxLinks: {type: Number, required: true, default: 10},
    features: [{type: String}]
}, {timestamps: true});

export default mongoose.model('Plans', planSchema);