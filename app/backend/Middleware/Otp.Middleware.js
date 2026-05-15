import jwt from "jsonwebtoken";


const AuthenticateOtpToken = (req, res, next) => {
    const otptoken = req.headers['otptoken'];
    if (!otptoken) {
        return res.status(403).json({ message: "Failed authenticated Require token", success: false });
    }
    try {
        const otpdecoded = jwt.verify(otptoken, process.env.JWT_SECRET);
        req.user = otpdecoded;
        next();
    }
    catch (err) {
        console.log(err);
        return res.status(401).json({ message: "Jwt Server Error", success: false });s
    }
}

export default AuthenticateOtpToken;