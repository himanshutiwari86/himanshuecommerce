const express = require("express");
const { protect, admin } = require("../middleware/authMiddleware");
const Product = require("../models/Products");

const router = express.Router();

// @route   GET /api/admin/products
// @desc    Get all products (Admin only)
// @access  Private/Admin
router.get("/", protect, admin, async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/admin/products/:id
// @desc    Delete a product by ID (Admin only)
// @access  Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: "Product deleted successfully" });
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// @route   PUT /api/admin/products/:id
// @desc    Update a product by ID (Admin only)
// @access  Private/Admin
router.put("/:id", protect, admin, async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
  
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
  
      // Update fields from request body
      product.name = req.body.name || product.name;
      product.description = req.body.description || product.description;
      product.price = req.body.price || product.price;
      product.countInStock = req.body.countInStock || product.countInStock;
      product.sku = req.body.sku || product.sku;
      product.category = req.body.category || product.category;
      product.brand = req.body.brand || product.brand;
      product.sizes = req.body.sizes || product.sizes;
      product.colors = req.body.colors || product.colors;
      product.collections = req.body.collections || product.collections;
      product.material = req.body.material || product.material;
      product.gender = req.body.gender || product.gender;
      product.images = req.body.images || product.images;
  
      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  });
  

module.exports = router;

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  {/* const express = require("express")
 const {protect,admin} = require("../middleware/authMiddleware");
const Product= require("../models/Products");


const router= express.Router()

//@route Get /api/admin/products
//@desc GEt all products (aDMIN ONLY)
//@ACCESS PRIvate /admin

router.get("/",protect,admin, async(req,res)=>{
    try{
        const products=await Product.find({})
        res.json(products);

    }catch(error){
        console.error(error);
        res.status(500).json({message:"server error"})
    
    }
})

module.exports= router*/}