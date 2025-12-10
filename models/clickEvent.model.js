import mongoose from "mongoose";

const clickEventSchema = mongoose.Schema({
    url: {type: String, required: true, ref: 'Urls'},
    ip: {type: String, required: true, unique: true},
    userAgent: {type: String, required: true,},
    createdAt: {type: Date, required: true, default: Date.now},
});

export default mongoose.model('clickEvents', clickEventSchema);