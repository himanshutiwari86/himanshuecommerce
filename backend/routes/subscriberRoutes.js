const express= require("express")
const router= express.Router()
const Subscriber= require("../models/Subscriber")

 //route GET /api/products/subscribe
  //@desc Handle newslwtter subscription
  // @access Public

  router.post("/subscribe", async(req,res)=>{
    const {email}= req.body
    if(!email){
        return res.status(400).json({message:"Email is required"})
    }
    try{
        //check if the email is already subscribed
        let subscriber= await Subscriber.findOne({email})
        if(subscriber){
            return res.status(400).json({message:"email is already subscribrd"})
        }
        // Create a new subscriber
        subscriber = new Subscriber ({email})
        await subscriber.save()
        res.status(201).json({message:"Successfuly subscribrd to the newsletter!"})
    }catch(error){
        res.status(500).send("server error")
        console.error(error)
     
    }
  })
module.exports= router