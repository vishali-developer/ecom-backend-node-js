import SignupModel from "../Models/User.Model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendOTPEmail from "../Config/mailSend.js";
import OtpModel from "../Models/Otp.Model.js";
import cloudinary from "../Config/Cloudinary.js";

// Helper: upload buffer to Cloudinary via stream
const uploadToCloudinary = (buffer, options) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
    stream.end(buffer);
  });
};

// Sign Up Controller
const SignUp = async (req, res) => {
  try {
    const { username, email, password, profileimage } = req.body;

    const enquiry = await SignupModel.findOne({ email });
    if (enquiry) {
      return res.status(409).json({ message: "Email Already Exist Please Login", success: false });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Profile image is required", success: false });
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer, {
      folder: "profile_pictures",
      public_id: `${Date.now()}_${username}_profile_pic`,
      resource_type: "image",
    });

    const newUser = new SignupModel({
      username,
      email,
      password: await bcrypt.hash(password, 10),
      profileimage: uploadResult.secure_url,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Sign Up successfully",
      success: true,
      profileimage: uploadResult.secure_url,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
};


// Login Controller
const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const enquiry = await SignupModel.findOne({ email });
    if (!enquiry) {
      return res.status(403).json({ message: "Auth Failed Email & Pass Wrong", success: false });
    }

    const isPasswordValid = await bcrypt.compare(password, enquiry.password);
    if (!isPasswordValid) {
      return res.status(403).json({ message: "Auth Failed Email & Pass Wrong", success: false });
    }

    const jwtToken = jwt.sign(
      { email: enquiry.email, id: enquiry._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      message: "Login successfully",
      success: true,
      token: jwtToken,
      email: enquiry.email,
      name: enquiry.username,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
};


// Update Profile Picture Controller
const UpdateProfilePic = async (req, res) => {
  try {
    const user = await SignupModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "Invalid User", success: false });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Profile image is required", success: false });
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer, {
      folder: "profile_pictures",
      public_id: `${user._id}_profile_pic`,
      overwrite: true,
      resource_type: "image",
    });

    await SignupModel.findByIdAndUpdate(user._id, { profileimage: uploadResult.secure_url });

    return res.status(200).json({
      message: "Profile Picture Updated Successfully",
      success: true,
      profileimage: uploadResult.secure_url,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
};


// Get User Data Controller
const getUserData = async (req, res) => {
  try {
    const user = await SignupModel.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found", success: false });
    }
    return res.status(200).json({ message: "User data retrieved successfully", success: true, user });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
};


// Forget Password And OTP Generate Controller
const ForgetPasswordAndOTPGenerate = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await SignupModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Wrong Email Please Enter Valid Email", success: false });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpData = new OtpModel({ email, otp });
    await otpData.save();
    await sendOTPEmail(email, otp, user.username);

    return res.status(200).json({ message: "OTP Sent Successfully", success: true, email });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
};


// Verify OTP and Reset Password Controller
const VerifyOTPandResetPassword = async (req, res) => {
  try {
    const { otp, email } = req.body;
    const otpRecord = await OtpModel.findOne({ email, otp });
    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or Expired OTP", success: false });
    }

    const resetToken = jwt.sign(
      { userId: otpRecord._id, email: otpRecord.email, purpose: "reset-password" },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    await OtpModel.deleteMany({ email });

    return res.status(200).json({ message: "OTP Verified Successfully", success: true, resetToken });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
};


// Update Password Controller
const UpdatePassword = async (req, res) => {
  try {
    const { newPassword } = req.body;
    const user = await SignupModel.findOne({ email: req.user.email });
    if (!user) {
      return res.status(404).json({ message: "User Not Found", success: false });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await SignupModel.findByIdAndUpdate(user._id, { password: hashedPassword });

    return res.status(200).json({ message: "Password Updated Successfully", success: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
};


// Registration User Details for Profile 
const UserDetails = async (req, res) => {
  try {
    const { fname , address , address2, phoneno , altphoneno, city , state , country , postalcode} = req.body;
   const user = await SignupModel.findOne({ email: req.user.email });
   if(!user){
      return res.status(404).json({ message: "User Not Found", success: false });
   }
   const updateDetails  = await SignupModel.findByIdAndUpdate(user.id, req.body, { new: true });
  return res.status(200).json({ message: "User Details Updated Successfully", success: true });
  } catch (error) {
   console.log(error);
   console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
}




export {
  SignUp,
  Login,
  getUserData,
  UpdateProfilePic, 
  ForgetPasswordAndOTPGenerate,
  VerifyOTPandResetPassword,
  UpdatePassword,
  UserDetails
};