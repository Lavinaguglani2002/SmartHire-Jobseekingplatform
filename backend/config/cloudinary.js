
const cloudinary = require("cloudinary").v2;
console.log("API KEY:", process.env.CLOUDINARY_API_KEY); // DEBUG
console.log("ENV CHECK:", process.env);


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

module.exports = cloudinary;