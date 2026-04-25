const express= require("express")
const multer = require("multer")
const cloudinary= require("cloudinary").v2
const streamifier= require("streamifier")
const router= express.Router()


require("dotenv").config()

//cloudinary Configuration
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET,


})
//multer setup using memeory storage
const storage= multer.memoryStorage()
const upload= multer({storage})

router.post("/", upload.single("image"), async (req,res)=>{
    try{
        if(!req.file){
            return res.status(400).json({message:"NO file Uploaded "})
        }
        //function to handle thje stream u7pload to cloudinary
        const streamUpload= (fileBuffer)=>{
            return new Promise ((resolve, reject)=>{
            const      stream = cloudinary.uploader.upload_stream((error, result)=>{
                    if (result){
                        resolve(result)
                    }else{
                        reject(error)
                    }
                })
                //use straamifier to convert file buffer to a stream
                streamifier.createReadStream(fileBuffer).pipe(stream)

            })
            

        }
      // call the streamUoload function
      const result = await streamUpload(req.file.buffer)
      // Respond with the uploaded image Url
      res.json({imageUrl: result.secure_url})

    }catch(error){
        console.error(error)
        res.status(500).json({message:"server Error"})
    }
})

module.exports = router;   // 👈 MUST be here
