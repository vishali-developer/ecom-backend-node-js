import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

const sendOTPEmail = async (email, otp, userName) => {
    try {
        await transporter.sendMail({
            from: '"My App" vishali8662912@gmail.com',
            to: email,
            subject: "Your OTP Verification Code",
            html: `
                <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>OTP Verification</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f7fa; font-family:Arial, sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f7fa; padding:30px 0;">
        <tr>
            <td align="center">

                <table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 15px rgba(0,0,0,0.08);">

                    <!-- Header -->
                    <tr>
                        <td align="center" style="background:#111827; padding:30px;">
                            <h1 style="margin:0; color:#ffffff; font-size:28px;">
                                OTP Verification
                            </h1>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px 35px;">

                            <h2 style="margin:0 0 15px; color:#111827; font-size:24px;">
                                Hello ${userName} 👋
                            </h2>

                            <p style="margin:0 0 20px; color:#4b5563; font-size:16px; line-height:1.7;">
                                We received a request to verify your account / reset your password.
                                Please use the following One-Time Password (OTP) to continue.
                            </p>

                            <!-- OTP Box -->
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td align="center">
                                        <div style="
                                            display:inline-block;
                                            padding:18px 40px;
                                            background:#f3f4f6;
                                            border:2px dashed #2563eb;
                                            border-radius:10px;
                                            font-size:36px;
                                            font-weight:bold;
                                            letter-spacing:8px;
                                            color:#111827;
                                            margin:20px 0;
                                        ">
                                            ${otp}
                                        </div>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin:0 0 15px; color:#ef4444; font-size:15px; font-weight:600;">
                                This OTP will expire in 1 minutes.
                            </p>

                            <p style="margin:0; color:#6b7280; font-size:15px; line-height:1.7;">
                                If you did not request this, please ignore this email.
                                Your account remains secure.
                            </p>

                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td align="center" style="background:#f9fafb; padding:25px;">
                            <p style="margin:0; font-size:14px; color:#6b7280;">
                                © 2026 Your Company Name. All Rights Reserved.
                            </p>
                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
</html>
            `
        });

        console.log("OTP Email Sent Successfully");
    } catch (error) {
        console.log("Mail Error:", error);
    }
};

export default sendOTPEmail;