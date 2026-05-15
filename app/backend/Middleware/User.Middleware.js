import Joi from "joi";
import jwt from "jsonwebtoken";

//Signup Validation
const SigninValidation = (req, res, next) => {
const signupSchema = Joi.object({
  username: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(100).required(),
  profileimage: Joi.string().uri().optional().allow(""),
});
  const { error } = signupSchema.validate(req.body);    
    if (error) {
        console.log(error);
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
}


//Login Validation
const LoginValidation = (req, res, next) => {
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(100).required(),
});
  const { error } = loginSchema.validate(req.body);    
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
}

//Authenticate Token Middleware for the User Routes
const AuthenticateToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if(!token) {
        return res.status(403).json({ message: "Failed authenticated Require token", success: false });
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch(err){
        console.log(err);
        return res.status(401).json({ message: "Jwt Server Error", success: false });
    }
}

export { SigninValidation, LoginValidation, AuthenticateToken };