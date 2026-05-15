import express from "express";
import { SignUp, Login, getUserData, UpdateProfilePic, ForgetPasswordAndOTPGenerate, VerifyOTPandResetPassword, UpdatePassword , UserDetails} from "../Controller/User.Controller.js";
import { SigninValidation, LoginValidation, AuthenticateToken } from "../Middleware/User.Middleware.js";
import AuthenticateOtpToken from "../Middleware/Otp.Middleware.js";
import upload from "../Config/uploadFile.js";
const AuthRouter = express.Router();


AuthRouter.post("/signup", upload.single("profileimage"), SigninValidation, SignUp);
AuthRouter.post("/login", LoginValidation, Login)
AuthRouter.get("/user-data", AuthenticateToken, getUserData);
AuthRouter.put("/update-profile-pic", upload.single("profileimage"), AuthenticateToken, UpdateProfilePic);
AuthRouter.post("/forget-password", ForgetPasswordAndOTPGenerate);
AuthRouter.post("/verify-otp-reset-password", VerifyOTPandResetPassword);
AuthRouter.post("/update-password", AuthenticateOtpToken, UpdatePassword);
AuthRouter.put("/user-profile-details-update" , AuthenticateToken ,UserDetails);



export default AuthRouter;