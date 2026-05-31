const cloudinary = require("../config/cloudinary");

const uploadResume = async (req, res) => {
  try {
    if (!req.files || !req.files.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const file = req.files.file;

    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      folder: "resumes",
      resource_type: "raw",
    });

console.log("Cloudinary URL:", result.secure_url);    
            console.log("FILE abSELECTED:", file);


    res.json({
      url: result.secure_url,
    });

  } 
  catch (err) {
  console.log("UPLOAD ERROR FULL:", err); // 🔥 IMPORTANT
  res.status(500).json({ message: err.message });
}
};

module.exports = { uploadResume };


