const express=require("express")
const Cart = require("../models/cart")
const Product= require("../models/Products")
const { protect} = require("../middleware/authMiddleware")

const router = express.Router()
//helper function to get a cart by user id or guest Id

const getCart= async (userId, guestId)=>{
    if(userId){
        return await Cart.findOne({user:userId})
    } else if(guestId){
        return await Cart.findOne({guestId})
    }
    return null;
}

//@route Post /api/cart
//@desc Add a product to the cart for a guest or logged in user
//@access Public
router.post("/", async (req, res) => {
    const { productId, quantity, size, color, guestId, userId } = req.body;
  
    try {
      const product = await Product.findById(productId);
      if (!product) return res.status(404).json({ message: "Product not found" });
  
      // ✅ ensure numbers
      const qty = Number(quantity) > 0 ? Number(quantity) : 1;
      const price = Number(product.price) || 0;
  
      let cart = await getCart(userId, guestId);
  
      if (cart) {
        const productIndex = cart.products.findIndex(
          (p) =>
            p.productId.toString() === productId &&
            p.size === size &&
            p.color === color
        );
  
        if (productIndex > -1) {
          // update quantity
          cart.products[productIndex].quantity += qty;
        } else {
          // add new product
          cart.products.push({
            productId,
            name: product.name,
            image: product.images[0]?.url || "",
            price,
            size,
            color,
            quantity: qty,
          });
        }
  
        // ✅ recalc total safely
        cart.totalPrice = cart.products.reduce(
          (acc, item) =>
            acc + (Number(item.price) || 0) * (Number(item.quantity) || 0),
          0
        );
  
        await cart.save();
        return res.status(200).json(cart);
      } else {
        // Create a new cart
        const newCart = await Cart.create({
          user: userId ? userId : undefined,
          guestId: guestId ? guestId : "guest_" + new Date().getTime(),
          products: [
            {
              productId,
              name: product.name,
              image: product.images[0]?.url || "",
              price,
              size,
              color,
              quantity: qty,
            },
          ],
          totalPrice: price * qty,
        });
  
        return res.status(201).json(newCart);
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "server error" });
    }
  });
  


//@route Post /api/cart
//@desc Update product quantity in the cart for a guest or logged-in user
//@access Public

router.put("/", async(req,res)=>{
    const { productId,quantity,size,color,guestId,userId}= req.body
   try{
    let cart= await getCart(userId,guestId);
    if(!cart) return res.status(404).json({message:"Cart not found"})
        const  productIndex= cart.products.findIndex( (p)=>    p.productId.toString()=== productId && p.size === size &&
    p.color=== color );
  
    if(productIndex >-1){
        //update quantity
        if(quantity>0){
            cart.products[productIndex].quantity = quantity;

        }else{
            cart.products.splice(productIndex,1);//remove product if quantity is  0
        }
         cart.totalPrice= cart.products.reduce((acc,item)=> acc+item.price*item.quantity,0);
         await cart.save()
         return res.status(200).json(cart)

    }else {
        return res.status(404).json({message:"Product not found in cart"})
    }


   }catch (error){

    console.error(error);
    return res.status(500).json({ message:"Server Error"})
   }
});

//2route DElete /api/cart
//@desc remove a product from the cart
//@access Public

router.delete("/", async (req,res)=>{
    const { productId, size,color,guestId,userId}= req.body
    try{
        let cart = await getCart(userId,guestId)
        if(!cart) return res.status(404).json({message:"cart not found"})

            const productIndex = cart.products.findIndex(
                (p)=>p.productId.toString()=== productId&& p.size===size && p.color=== color
            )
    if(productIndex>-1){
        cart.products.splice(productIndex,1)
        cart.totalPrice= cart.products.reduce(
            (acc,item)=> acc + item.price*item.quantity,0
        );
        await cart.save();
        return res.status(200).json(cart) 
    }else{
        return res.status(404).json({message:"product not found in cart"})
    }

    } catch (error){
        console.error(error);
        return res.status(500).json({ message:"Server Error"})
      
    }
  
})

// route@ GEt /api/cart
//@desc Get logged-in user's or gest user's cart 
//@access Public 
router.get("/", async (req,res)=>{
    const {userId,guestId}= req.query
    try{
        const cart = await getCart(userId,guestId);
        if(cart){
            res.json(cart)
        }else{
            res.status(404).json({message:"Cart not found"})
        }
    }catch(error){
        console.error(error);
        res.status(500).json({message:"server error"})

    }
})

//@route Post /api/cart/merge
//2desc Merge guest cart into user cart on login
//@access Private
router.post("/merge",protect,async (req,res)=>{
  const {guestId}= req.body
  try{
      //find  the guest cart and user cart
    
  const guestCart= await Cart.findOne({ guestId})
  const userCart = await Cart.findOne({user:req.user._id})
  if(guestCart){
    if(guestCart.products.length===0){
        return res.status(400).json({message:"GUEST CART IS EMPTY"})
    }
    if(userCart){
        // merge guest cart into user cart
        guestCart.products.forEach((guestItem)=>{
            const productIndex = userCart.products.findIndex(
                (item)=> item.productId.toString()=== guestItem.productId.toString()&&
                item.size=== guestItem.size && item.color === guestItem.color

            )
            if(productIndex>-1){
                //if the items exits in the user Cart, update the quantity
                userCart.products[productIndex].quantity += guestItem.quantity
            }  else{
                //otherwise, add the guest item to the cart
                userCart.products.push(guestItem)
            }
         });
         userCart.totalPrice = userCart.products.reduce(
            (acc,item)=> acc+ item.price*item.quantity,0
        )
         await userCart.save()
         //remove the gust caert after merging
         
         try{
            await Cart.findOneAndDelete({ guestId});

         }catch(error){
            console.error("Error deleting guest cart:",error)
         }
         res.status(200).json(userCart)
       



        } else{
            // if the user has no existing cart, assign  the guest cart to the user
            guestCart.user= req.user._id;
            guestCart.guestId= undefined
            await guestCart.save()
            res.status(200).json(guestCart)
          } 

   } else{
    if(userCart){
        //guest cart has already been merged return usercart 
        return res.status(200).json(userCart)
    } res.status(404).json({message:"Guest cart not found "})
   }

  } catch(error){
    console.error(error);
    res.status(500).json({message:"server error"})

}

  
})




module.exports= router;



