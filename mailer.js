require("dotenv").config();

const nodemailer = require("nodemailer");

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendEmail(email, subject, message) {
  await transport.sendMail({
    from: "khaled@nightward.com",
    to: email,
    subject: subject,
    text: message,
  });

  console.log("Email sent to:", email);
}

module.exports = sendEmail;
