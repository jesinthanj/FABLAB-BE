import * as nodemailer from "nodemailer"
require('dotenv').config();

export const sendMail = (receiver: string, text: string): void => {
    var transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.SMTP_EMAIL,
            pass: process.env.SMTP_PASSWORD,
        },
    });

    var mailOptions = {
        from: "Team Fablab",
        to: receiver,
        subject: "OTP For Account Recovery",
        text: `Your OTP is ${text}`,
    };

    transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
            console.log(error);
        } else {
            console.log("Email sent: " + info.response);
        }
    });
}