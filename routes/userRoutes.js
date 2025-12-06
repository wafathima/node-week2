//day3🟥
// const express = require("express");
// const User = require("../models/User");
// const router = express.Router();

// //CREATE
// router.post("/",async(req,res)=>{
//     const user = await User.create(req.body);
//     res.json({message:"User created",user});
// });

// //READ
// router.get("/",async (req,res)=>{
//     const users = await User.find();
//     res.json(users)
// });

// //UPDATE
// router.put("/:id",async(req,res)=>{
//     const user = await User.findByIdAndUpdate(req.params.id,req.body,{new:true})
//     res.json({message:"user updated",user});
// });

// //DELETE
// router.delete("/:id",async(req,res)=>{
//     await User.findByIdAndDelete(req.params.id);
//     res.json({message:"User deleted"})
// });
// module.exports = router;


// day4🟥
// const express = require("express");
// const User = require("../models/User");
// const Profile = require("../models/Profile");

// const router = express.Router();

// router.post("/", async (req, res) => {
//   try {
//     const { name, age, bio, website } = req.body;

//     const profile = await Profile.create({ bio, website });

//     const user = await User.create({
//       name,
//       age,
//       profile: profile._id,
//     });

//     res.json({ message: "User created!", user });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// router.get("/", async (req, res) => {
//   const users = await User.find().populate("profile");
//   res.json(users);
// });

// router.get("/:id", async (req, res) => {
//   const user = await User.findById(req.params.id).populate("profile");
//   res.json(user);
// });

// router.put("/:id", async (req, res) => {
//   const updatedUser = await User.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   ).populate("profile");

//   res.json({ message: "Updated!", updatedUser });
// });

// router.delete("/:id", async (req, res) => {
//   const user = await User.findById(req.params.id);

//   if (!user) return res.status(404).json({ message: "User not found" });

//   await Profile.findByIdAndDelete(user.profile);

//   await User.findByIdAndDelete(req.params.id);

//   res.json({ message: "Deleted!" });
// });

// module.exports = router;

// day5🟥