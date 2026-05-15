import mongoose from "mongoose";

const SignUpSchema = mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    profileimage: {
        type: String,
        required:false
    },
    fname:{
        type:String,        
        required:false
    },
    address:{
        type:String,
        required:false
    },
    address2:{
        type: String,
        required:false
    },
    city:{
        type:String,
        required:false
    },
    state:{
        type:String,
        required:false
    },
    country:{
        type:String,
        required:false
    },
    postalcode:{
        type:Number,
        required:false
    },
    phoneno:{
        type:Number,
        required:false
    },
    altphoneno:{
      type:Number,
      required:false
    }
},
    {
        timestamps: true
    })

const SignupModel = mongoose.model("UserData", SignUpSchema);
export default SignupModel; 

