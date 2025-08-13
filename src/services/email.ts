import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // upgrade later with STARTTLS
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});
async function SendEmail(to, sub, msg) {
    try {
        await transporter.sendMail({
            from: '"Trung Tâm Đào Tạo Lái Xe" <anhvo482004@gmail.com>',
            to: to,
            subject: sub,
            html: msg,
        });
    } catch (error) {
        console.error("SendEmail error:", error);
    }
}


export { SendEmail }