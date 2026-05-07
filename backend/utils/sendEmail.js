// const nodemailer = require("nodemailer");

// const sendEmail = async (email, otp) => {
//   try {
//     let transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: email,
//       subject: "Your OTP Code",
//       text: `Your OTP is ${otp}`,
//     });

//     console.log("OTP email sent");
//   } catch (error) {
//     console.log("Email error:", error);
//   }
// };

// module.exports = sendEmail;
