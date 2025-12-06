// simple req&res🟧
// const express = require("express")
// const app = express();


// app.get("/home",(req,res)=>{
//     console.log(req.method)
//     res.send("hello i'm from server")
// });
// app.listen(4000,()=>{
//     console.log("running in port 4000")
// })

// get&post🟧
// const express = require("express")
// const app = express();
// app.use(express.json());

// app.get("/welcome",(req,res)=>{
//     res.send("Welcome to Express!")
// });

// app.post("/submit",(req,res)=>{
//    res.json({
//     message:"Data received!",
//     body:req.body
//    })
// })

// app.listen(4000,()=>{
//     console.log("running in server 4000")
// })


// route🟧
// const express = require("express")
// const app = express();

// app.get("/hello",(req,res)=>{
//     res.send("Hello Dude!")
// });
// app.post("/save",(req,res)=>{
//     res.send("Data saved!")
// });
// app.listen(3000,()=>{
//     console.log("server running on post 3000")
// })

// 🟧
// const express = require("express");
// const app = express();

// const userRoutes = require("./Routes/userRouter");

// app.use("/users",userRoutes)

// app.listen(3000,()=>{
//     console.log("server running...")
// })

// middleware🟧
// const express = require("express");
// const app = express();

// const logger = (req,res,next)=>{
//     console.log(req.method, req.url);
//     next();
// }
// app.use(logger);

// app.get("/",(req,res)=>{
//     res.send("Home page")
// });
// app.listen(4000)

// 🟧
// const express =require("express");
// const app = express();

// const auth = (req,res,next)=>{
//     if(req.query.token === "12345"){
//         next()
//     }else {
//         res.send("Access Denied!")
//     }
// }
// app.get("/dashboard",auth,(req,res)=>{
//    res.send("Welcome to dashboard!")
// })
// app.listen(4000)

// multer🟧
// const express = require("express");
// const multer = require("multer");
// const app = express();

// const upload = multer({dest:"/uploads"});

// app.post("/upload",upload.single("myfile"),(req,res)=>{
//     res.send({
//         message:"file uploaded!",
//         file:req.file
//     })
// })
// app.listen(4000)

// 🟧
// const express = require("express");
// const multer = require("multer");
// const app = express();

// const upload = multer({dest:"/uploads"})

// app.post("/upload",upload.array("photos",4),(req,res)=>{
//     res.send({
//         message:"file uploded!",
//         files: req.files
//     })
// })
// app.listen(5000)

// parser🟧
// const express = require("express");
// const app = express();

// app.use(express.json());
// app.use(express.urlencoded({extended:true}));

// app.post("/register",(req,res)=>{
//     console.log(req.body);
//     res.send("Data received!")
// });
// app.listen(4000)

// day1🟨
// const express = require("express");
// const app = express();

// const myMiddleware = (req,res, next)=>{
//     console.log("Middleware running... Request URL",req.url);
//     next();
// };

// app.use(express.json());
// app.use(myMiddleware);

// app.get("/hello",(req, res)=>{
//     res.send("GET: hello! this is GET route");
// });

// app.post("/hello",(req,res)=>{
//     const data = req.body;
//     res.json({
//         message:"POST: your data received!",
//         receivedData:data,
//     });
// });

// app.listen(5000,()=>{
//     console.log("Server running in PORT 5000")
// })

// day1 multer🟥
// const express = require("express");
// const multer = require("multer");
// const path = require("path")

// const app = express();

// app.use(express.json());

// const storage = multer.diskStorage({
//     destination: function(req,file,cb){
//         cb(null, "uploads/");
//     },
//     filename:function(req,file,cb){
//         cb(null, Date.now() + path.extname(file.originalname));
//     },
// });
// const upload = multer({storage:storage});

// app.get("/",(req,res)=>{
//     res.send("Welcome! File upload server is running!");
// });

// app.post("/upload",upload.single("myfile"),(req,res)=>{
//     res.json({
//         message:"file uploaded successfully!",
//         file:req.file,
//     });
// });

// app.listen(5000,()=>{
//     console.log("Server running on PORT 5000")
// })

// day2🟥
// const express = require("express");
// const app = express();

// app.use(express.json());

// let users =[
//     {id: 1, name:"wafa"},
//     {id: 2, name:"emma"},
// ];

// app.post("/users",(req,res)=>{
//     const newUser ={
//         id:users.length +1,
//         name:req.body.name,
//     };
//     users.push(newUser);

//     res.json({
//         message:"User created successfully!",
//         user:newUser,
//     });
// });

// app.get("/users",(req,res)=>{
//     res.json(users)
// })

// app.get("/users/:id",(req,res)=>{
//     const id = Number(req.params.id);
//     const user = users.find((u)=>u.id===id)

// if(!user){
//     return res.status(404).json({message:"user not found!"})
// }
// res.json(user)
// });

// app.put("/users/:id",(req,res)=>{
//     const id = Number(req.params.id);
//     const user = users.find((u)=> u.id === id);

//     if(!user){
//         return res.status(404).json({message:"User not found!"})
//     }
//     user.name = req.body.name;

//     res.json({
//         message:"User update successfully!",
//         user,
//     });
// });

// app.delete("/users/:id",(req,res)=>{
//     const id = Number(req.params.id);
//     const index = users.findIndex((u)=> u.id === id)
    
//     if(index === -1){
//         return res.status(404).json({message:"User not found"})
//     }
//     users.splice(index ,1);

//     res.json({message:"User deleted successfully!"})
// });

// app.listen(5000,()=>{
//     console.log("Server running att PORT 5000")
// })

// day3🟥
// const express = require("express");
// const connectDB = require("./config/db");
// const userRoutes = require("./routes/userRoutes");

// const app = express();
// connectDB();

// app.use(express.json());
// app.use("/users", userRoutes)

// app.listen(5000,()=>{
//     console.log("server running on port 5000")
// })

// day4🟥
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const userRoutes = require("./routes/userRoutes");

// const app = express();

// connectDB();

// app.use(cors());
// app.use(express.json());

// app.use("/users",userRoutes);

// app.listen(5000,()=>{
//     console.log("Server running on port 5000")
// })

// day5🟥
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes")

// const app = express();
// connectDB();

// app.use(cors());
// app.use(express.json());

// app.use("/auth",authRoutes);

// app.listen(5000,()=>{
//     console.log("Server running on PORT 5000")
// })