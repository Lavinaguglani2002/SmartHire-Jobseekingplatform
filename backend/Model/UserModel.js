const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["jobseeker","employer"],
      required: true,
    },

    contactNo: {
      type: String,
      required: true,
      trim: true,
    },

    otp: String,
otpExpires: Date,
isVerified: {
  type: Boolean,
  default: false
},
    companyName: {
      type:String,
      required: function() {
        return this.role === "employer";
      }
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);