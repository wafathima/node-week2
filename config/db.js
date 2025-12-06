const mongoose = require("mongoose");

const connectDB = async () =>{
    try{
       await mongoose.connect("mongodb+srv://wafa_db_user:ckwafa@cluster0.2vkkwhv.mongodb.net/?appName=Cluster0")
      console.log("DB connected")
    }catch(err){
        console.log("DB Error",err)
    }
};
module.exports = connectDB;

