const express=require("express")
const User=require("../models/user");
const jwt=require("jsonwebtoken")
const {protect}=require("../middleware/authMiddleware")

const router=express.Router()

//@route Post /api/users/register
//@desc Register a new user
//@access Public

router.post("/register",async(req ,res)=>{
    const {name,email,password}=req.body

    try{
  //Registration logic
  let user=await User.findOne({email});
  if (user) return res.status(400).json({message:"user already exists"})
    user = new User({name,email,password})
await user.save();
// create JWT payload
const payload={user:{id:user._id,role:user.role}} 
//sign and return the token along with 
jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"40h"},(err,token)=>{
    if(err) throw err;
    //send the user4 and token in response
    res.status(201).json({
        user:{
            _id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
        },
        token,

    })
})

    }catch(error){
        console.log(error)
        res.status(500).send("server error")
    }
})


//@route post /api/users/login
//@desc Authentication user
//@access Public
router.post("/login", async (req,res)=>{
    const {email,password}=req.body;
    try{
        let user= await User.findOne({email});
        if (!user) return res.status(400).json({message:"Invalid credentials"});
        const isMatch=await user.matchPassword(password)
        if(!isMatch)  return res.status(400).json({message:"Invalid credentials"})

       // create JWT payload
const payload={user:{id:user._id,role:user.role}}
//sign and return the token along with 
jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"40h"},(err,token)=>{
    if(err) throw err;
    //send the user4 and token in response
    res.json({
        user:{
            _id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
        },
        token,

    })
})


    } catch (error) {

        console.error(error);
        res.status(500).send("sERVER eRROR")
    }
});

//@route GET /api/users/profile
//@desc GET logged in users profile (Protecteed route)
//@accesss Private
router.get("/profile",protect,async(req,res)=>{
    res.json(req.user)
})



module.exports=router;