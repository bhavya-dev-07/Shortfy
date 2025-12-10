import mongoose from "mongoose";

const urlSchema = mongoose.Schema({
    originalUrl: {type: String, required: true},
    shortCode: {type: String, required: true, unique: true},
    owner: {type: String, ref: 'Users',},
    createdAt: {type: Date, required: true, default: Date.now},
    clicksCount: {type: Number, default: 0},
    isActive: {type: Boolean, default: false},
});

export default mongoose.model('Urls', urlSchema);