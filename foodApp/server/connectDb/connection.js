 const mongoose = require('mongoose') ;
 require("dotenv").config() ;
 const dbConnect = () => {
    try {
        mongoose.connect(process.env.MONGO_URI )
        .then(() => console.log("db connected successfully"))
    } catch (error) {
        return error.message;
    }
 }

 module.exports = { dbConnect }