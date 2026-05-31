const User = require("../Model/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// REGISTER USER
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, contactNo, companyName } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      contactNo,
      companyName: role === "employer" ? companyName : undefined,
      isVerified: false,
    });

    console.log("REGISTER SUCCESS");

    // IMPORTANT: no await block

    return res.status(201).json({
      message: "User registered successfully",
      userId: user._id
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};
// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required ❌" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found ❌" });
    }


    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password ❌" });
    }

    const token = jwt.sign(
      { email: user.email, userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "6h" }
    );

    res.status(200).json({
      message: "Login successful ✅",
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
            contactNo: user.contactNo,
    companyName: user.companyName

      },
      token,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error ❌" });
  }
};
// const sendOtp = async (req, res) => {
//   try {
//     const { email } = req.body;

//     console.log("REQ EMAIL:", email);

//     const user = await User.findOne({ email });

//     if (!user) {
//       console.log("USER NOT FOUND");
//       return res.status(404).json({ message: "User not found" });
//     }

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();

//     user.otp = otp;
//     user.otpExpires = Date.now() + 10 * 60 * 1000;
//     await user.save();

//     console.log("OTP:", otp);

//     try {
//       await sendEmail(email, otp);
//       console.log("EMAIL SENT");
//     } catch (err) {
//       console.log("EMAIL ERROR:", err);
//     }

//     // ✅ VERY IMPORTANT
//     return res.status(200).json({ message: "OTP sent" });

//   } catch (error) {
//     console.log("ERROR:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// };
// const verifyOtp = async (req, res) => {
//   const { email, otp } = req.body;

//   const user = await User.findOne({ email });

//   if (!user) return res.status(404).json({ message: "User not found" });

//   if (user.otp !== otp) {
//     return res.status(400).json({ message: "Invalid OTP" });
//   }

//   if (user.otpExpires < Date.now()) {
//     return res.status(400).json({ message: "OTP expired" });
//   }

//   user.isVerified = true;
//   user.otp = null;
//   user.otpExpires = null;

//   await user.save();

//   res.json({ message: "Email verified successfully" });
// };
module.exports={loginUser,registerUser};
