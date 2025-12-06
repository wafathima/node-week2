const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb+srv://wafafathima:hellomongo123@cluster0.edtwew1.mongodb.net/?appName=Cluster0")
.then(async ()=>{
 const users = await User.find();
 console.log(users);

 mongoose.connection.close();
})
.catch(err => console.log(err))