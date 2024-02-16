const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
app.use(cookieParser());
app.use(express.json());
const cors = require("cors");
const {dbConnect} = require("./connectDb/connection")
dbConnect() ;
app.use(cors(
  {
    origin: ["http://localhost:5173"],
    credentials: true,
  }
));
const routes = require("./routes");

require("dotenv").config();




app.use("/api" , routes)
app.listen(5000, (req, res) => {
  console.log("Server is running on port 5000");
});
