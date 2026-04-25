const express =require("express")
const Product =require("../models/Products")
const {protect,admin}=require("../middleware/authMiddleware")

const router=express.Router()
//@route Post /api/Products
//@desc Create a new Product
//@access Private /Admin

router.post("/",protect,admin,async(req,res)=>{
    try{
        const {
            name,
            description,
            price,
            discountPrice,
            countInStock,
            category,
            brand,
            sizes,
            colors,
            collections,
            material,
            gender,
            images,
            isFeatured,
            isPublished,
            tags,
            dimensions,
            weight,
            sku,
        }=req.body;

      const product=new Product({
        name,
        description,
        price,
        discountPrice,
        countInStock,
        category,
        brand,
        sizes,
        colors,
        collections,
        material,
        gender,
        images,
        isFeatured,
        isPublished,
        tags,
        dimensions,
        weight,
        sku,
        user:req.user._id// reference to the admin user who created it
    }) ;

    const createdProduct= await product.save()
    res.status(201).json(createdProduct)


    } catch (error){
        console.error(error)
        res.status(500).send("server Error")
    }
})

//@route Put /api/products/:id
//@desc Update an existinf products Id 
//@acress Private /Admin

router.put("/:id",protect,admin ,async(req,res)=>{
   try{
    const {
        name,
        description,
        price,
        discountPrice,
        countInStock,
        category,
        brand,
        sizes,
        colors,
        collections,
        material,
        gender,
        images,
        isFeatured,
        isPublished,
        tags,
        dimensions,
        weight,
        sku,}=req.body;

        //find product by Id
        const product= await Product.findById(req.params.id);
        if(product){
            //UPdate a product fields
            product.name = name || product.name;
product.description = description || product.description;
product.price = price || product.price;
product.discountPrice = discountPrice || product.discountPrice;
product.countInStock = countInStock || product.countInStock;
product.category = category || product.category;
product.brand = brand || product.brand;
product.sizes = sizes || product.sizes;
product.colors = colors || product.colors;
product.collections = collections || product.collections;
product.material = material || product.material;
product.gender = gender || product.gender;
product.images = images || product.images;
product.isFeatured = isFeatured !==  undefined? isFeatured: product.isFeatured;
product.isPublished = isPublished !==  undefined? isPublished: product.isPublished;
product.tags = tags || product.tags;
product.dimensions = dimensions || product.dimensions;
product.weight = weight || product.weight;
product.sku = sku || product.sku;

const updatedProduct = await product.save();
res.json(updatedProduct)

        }else {
            res.status(404).json({message:"product not found"})
        }
        
    


   }catch(error){
    console.error(error) 
    res.status(500).send("server error")
   }
});

// @routes Delete /api/products/:id
//@desc delete a product by Id
//@access Private/Admin

router.delete("/:id",protect,admin,async(req,res)=>{
    try{
        //find the profduvt
           const product= await Product.findById(req.params.id);

           if(product){
            //remove the productr from db
            await product.deleteOne();
            res.json({ message:"product removed "});
           } else{
            res.status(404).json({message:"Product not found"});
           }
    }catch (error){
        console.error(error);
        res.status(500).send("server error")
        
    }
});

//@roue GEt /api/Prtoduc
//2desc GET al  produvts with optionaql qury filtersd
//@access Public


router.get("/", async (req, res) => {
    try {
      const {
        collection,
        size,
        color,
        gender,
        minPrice,
        maxPrice,
        sortBy,
        search,
        category,
        material,
        brand,
        limit,
      } = req.query;
  
      let query = {};
  
      // filter logic
      if (collection && collection.toLowerCase() !== "all") {
        query.collections = collection;
      }
  
      if (category && category.toLowerCase() !== "all") {
        query.category = category;
      }
  
      if (material) {
        query.material = { $in: material.split(",") };
      }
  
      if (brand) {
        query.brand = { $in: brand.split(",") };
      }
  
      if (size) { // ✅ fixed
        query.sizes = { $in: size.split(",") };
      }
  
      if (color) {
        query.colors = { $in: [color] };
      }
  
      if (gender) {
        query.gender = gender;
      }
  
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice); // ✅ fixed
        if (maxPrice) query.price.$lte = Number(maxPrice); // ✅ fixed
      }
  
      if (search) { // ✅ fixed
        query.$or = [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ];
      }
     
  
      let sort = {};
  
      // sort logic
      if (sortBy) {
        switch (sortBy) {
          case "priceAsc":
            sort = { price: 1 };
            break;
          case "priceDesc":
            sort = { price: -1 };
            break;
          case "popularity": // ✅ spelling fixed
            sort = { rating: -1 };
            break;
          default:
            break;
        }
      }
  
      // Fetch products and apply sorting and limit
      let products = await Product.find(query)
        .sort(sort)
        .limit(Number(limit) || 0);
  
      res.json(products);
    } catch (error) {
      console.error(error);
      res.status(500).send("Server Error");
    }
  });



  //@route GET /api/producta/best*seller
   //@desc Retrieve the product with highest rating
   //@access Public 
   
   router.get("/best-seller", async (req,res)=>{
    try{
      const bestseller = await Product.findOne().sort({rating:-1})
      if(bestseller){
        res.json(bestseller)
      }else{
        res.status(404).json({message:"no best seller found"})
      }
    } catch(error){
      console.error(error)
        res.status(500).send("server error")
   
    }
   })


    //route GET /api/products/new-arrivals
  //@desc Retrieve latest 8 products- Creation
  // @access Public

  router.get("/new-arrivals", async (req,res)=>{
    try{
     //fetch latest 8 products
    const newArrivals= await Product.find().sort({ createdAt: -1}).limit(8) 
    res.json(newArrivals)
    }
    catch(error){
      console.error(error)
        res.status(500).send("server error")
   
    }
  })
      


  
  //route GET /api/products/:id
  //@desc GET a simplee products by Id
  // @access Public
  router.get("/:id", async (req, res)=>{
    try{
        const product = await Product.findById(req.params.id)
        if(product){
            res.json(product)
        }else{
            res.status(404).json({message:"Product Not Found"})

        }
    }catch (error){
       res.status(500).send("server error")
     console.error(error)
    }   
  });



  

  //@route GET /api/products/similar/:id
  //@desc Retrieve siliml products based on the current products's gender and category
  //@access Public

 

    router.get("/similar/:id", async (req, res) => {
        const { id } = req.params;
      console.log(id)
      
      
      
       try{
        const product = await Product.findById(id)
        if(!product){
          return res.status(404).json({ message:"Product not found"});

        }
         const similarProducts= await Product.find({
          _id:{$ne:id},
          gender: product.gender,
          category:product.category,

         }).limit(4);

         res.json(similarProducts)

       }  catch(error){
         console.error(error)
         res.status(500).send("server error")
       }
      
      
      
      });

   

module.exports= router;