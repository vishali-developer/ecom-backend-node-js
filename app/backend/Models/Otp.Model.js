import mongoose from "mongoose";

const OtpSchema = mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 60
    }
    
});

const OtpModel = mongoose.model("OtpData", OtpSchema);
export default OtpModel; 

