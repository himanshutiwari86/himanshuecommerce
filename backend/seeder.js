const mongoose= require("mongoose");
const Product= require("./models/Products")
const dotenv = require("dotenv")
const User = require("./models/user")
const Cart = require("./models/cart")
const products=require("./data/products")


dotenv.config()
//connect to mongoDb
mongoose.connect(process.env.MONGO_URI)
//FUNction to seed data
 
const seedData= async ()=>{
    try{
        // clear existing data
        await Product.deleteMany();
        await User.deleteMany()
        await Cart.deleteMany()
        
        // create a default admin user


        const createdUser = await User.create({
            name:"Admin User",
            email:"admin@example.com",
            password:"123434",
            role:"admin"

        });

        //Assign the default user Id to each product
        const userID=createdUser._id
        const  sampleProducts =products.map((product)=>{
            return {...product,user : userID}
        });

        await Product.insertMany(sampleProducts);
        console.log("product data seded successfully")
        process.exit()
    }catch(error){
        console.error("Eror seeding the data", error)
        process.exit(1)

    }

    
}
seedData()