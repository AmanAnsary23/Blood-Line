import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "amanansary23@gmail.com",
        pass: "qewb cuyj dhpl yicu"
    }
})