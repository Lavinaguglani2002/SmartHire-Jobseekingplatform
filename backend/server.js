require("dotenv").config({ path: "./.env" });
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const Connectdb = require("./connectdb/db");
const Userroute = require("./Routes/Userroute");
const fileUpload = require("express-fileupload");


const app = express();
const PORT = 5000;

app.use(cors())
app.use(express.json());
app.use(fileUpload({
  useTempFiles: true,
}));

app.use("/api", Userroute);

app.get("/", (req, res) => {
  res.send("API is running...");
});



Connectdb().then(() => {
  app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
  });
});
