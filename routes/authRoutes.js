// day5🟥
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middelware/authMiddelware");

const router = express.Router();

router.post("/register", async(req,res)=>{
    const {name,email,password} = req.body;

    const hashedPassword = await bcrypt.hash(password,10)

    const user = await User.create({
        name,
        email,
        password:hashedPassword
    });
    res.json({message:"User registered!",user})
});

router.post("/login",async(req,res)=>{
    const {email , password } = req.body;

    const user = await User.findOne({email});

    if(!user)
        return res.status(404).json({message:"User not found"});

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch)
        return res.status(401).json({message:"Wrong password"});

    const token = jwt.sign(
        {id: user._id, email: user.email},
        "secret123",
        {expiresIn:"1h"}
    );
    res.json({message:"Login success!",token});
});

router.get("/me",auth,(req,res)=>{
    res.json({message:"Welcome! token is valid.",user:req.user})
});
module.exports = router;
