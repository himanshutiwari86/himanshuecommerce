import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ---------------- Helpers ----------------
const loadCartFromStorage = () => {
  const storedCart = localStorage.getItem("cart");
  return storedCart ? JSON.parse(storedCart) : { products: [] };
};

const saveCartToStorage = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// A small util to normalize errors
const getErrorMessage = (error, fallback) => {
  return (
    error.response?.data?.message ||
    error.message ||
    fallback ||
    "Something went wrong"
  );
};

// ---------------- Thunks ----------------
export const FetchCart = createAsyncThunk(
  "cart/fetchCart",
  async ({ userId, guestId }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        { params: { userId, guestId } }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue({ message: getErrorMessage(error, "Failed to fetch cart") });
    }
  }
);

export const addtoCart = createAsyncThunk(
  "cart/addToCart",
  async ({ productId, quantity, size, color, guestId, userId }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        {
          productId,
          quantity: Number(quantity) || 1, // sanitize
          size,
          color,
          guestId,
          userId,
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue({ message: getErrorMessage(error, "Failed to add to cart") });
    }
  }
);

export const updateCartItemQuantity = createAsyncThunk(
  "cart/updateCartItemQuantity",
  async ({ productId, quantity, guestId, userId, size, color }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/cart`, {
        productId,
        quantity,
        size,
        color,
        guestId,
        userId,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue({ message: getErrorMessage(error, "Failed to update item quantity") });
    }
  }
);

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async ({ productId, guestId, userId, size, color }, { rejectWithValue }) => {
    try {
      const response = await axios({
        method: "DELETE",
        url: `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        data: { productId, guestId, userId, size, color },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue({ message: getErrorMessage(error, "Failed to remove item") });
    }
  }
);

export const mergeCart = createAsyncThunk(
  "cart/mergeCart",
  async ({ guestId, user }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/merge`,
        { guestId, user },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue({ message: getErrorMessage(error, "Failed to merge cart") });
    }
  }
);

// ---------------- Slice ----------------
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: loadCartFromStorage(),
    loading: false,
    error: null,
  },
  reducers: {
    clearCart: (state) => {
      state.cart = { products: [] };
      localStorage.removeItem("cart");
    },
  },
  extraReducers: (builder) => {
    const setPending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const setFulfilled = (state, action) => {
      state.loading = false;
      state.cart = action.payload;
      saveCartToStorage(action.payload);
    };
    const setRejected = (state, action, fallbackMsg) => {
      state.loading = false;
      state.error = action.payload?.message || action.error?.message || fallbackMsg;
    };

    builder
      .addCase(FetchCart.pending, setPending)
      .addCase(FetchCart.fulfilled, setFulfilled)
      .addCase(FetchCart.rejected, (state, action) =>
        setRejected(state, action, "Failed to fetch cart")
      )

      .addCase(addtoCart.pending, setPending)
      .addCase(addtoCart.fulfilled, setFulfilled)
      .addCase(addtoCart.rejected, (state, action) =>
        setRejected(state, action, "Failed to add to cart")
      )

      .addCase(updateCartItemQuantity.pending, setPending)
      .addCase(updateCartItemQuantity.fulfilled, setFulfilled)
      .addCase(updateCartItemQuantity.rejected, (state, action) =>
        setRejected(state, action, "Failed to update item quantity")
      )

      .addCase(removeFromCart.pending, setPending)
      .addCase(removeFromCart.fulfilled, setFulfilled)
      .addCase(removeFromCart.rejected, (state, action) =>
        setRejected(state, action, "Failed to remove item")
      )

      .addCase(mergeCart.pending, setPending)
      .addCase(mergeCart.fulfilled, setFulfilled)
      .addCase(mergeCart.rejected, (state, action) =>
        setRejected(state, action, "Failed to merge cart")
      );
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;








//real code not showing confirmation page
/*

import  {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"

// Helper functioon to load cart from localStorage
const loadCartFromStorage=()=>{
    const storedCart = localStorage.getItem("cart");
    return storedCart? JSON.parse(storedCart):{products:[]}
};
//helper function to save cart to localStorage
const saveCartToStorage = (cart)=>{
    localStorage.setItem("cart",JSON.stringify(cart))
}
// Fetch cart for a usert or guest

export const FetchCart= createAsyncThunk("Cart/fetchCart",async({userId,guestId},{rejectWithValue })=>{
 try{
    const response= await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        {
            params:{userId,guestId}
        }
    )
    return response.data
 }catch(error){
      console.error(error);
      return rejectWithValue(error.response.data)
 }
})

//Add an item to the cart for a user  or guest 
export const addtoCart = createAsyncThunk(
    "cart/addToCart",
    async ({ productId, quantity, size, color, guestId, userId }, { rejectWithValue }) => {
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
          {
            productId,
            quantity: Number(quantity) || 1,   // ✅ sanitize here
            size,
            color,
            guestId,
            userId,
          }
        );
        return response.data;
      } catch (error) {
        return rejectWithValue(error.response.data);
      }
    }
  );
  

//u8pdate the quantity of an iktem in the cart
export const updateCartItemQuantity= createAsyncThunk("cart/updateCartItemQuantity", async ({productId,quantity,guestId,userId,size,
    color},{rejectWithValue})=>{
        try{
            const response= await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/cart`,{
                productId,
                quantity,
                size,
                color,
                guestId,
                userId,
            })
            return response.data
        }catch(error){
            return rejectWithValue(error.response.data)
        }
    })

   //REmove an item from the cart
   
   export const removeFromCart= createAsyncThunk("cart/removeFromCart",
    async ({productId,guestId,userId,size,color},{rejectWithValue})=>{
        try{
            const response= await axios({
                method:"DELETE",
                url:`${import.meta.env.VITE_BACKEND_URL}/api/cart`,
                data:{productId,guestId,userId,size,color},
            })
            return response.data
        }catch(error){
             return rejectWithValue(error.response.data)
        }
    }
   )

   //MERge guest cart into user cart

   export const mergeCart = createAsyncThunk("cart/mergeCart",
    async ({guestId,user},{rejectWithValue})=>{
        try{
            const response= await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/cart/merge`,
                { guestId,user},{
                    headers:{
                        Authorization:`Bearer ${localStorage.getItem("userToken")}`
                    },
                }
            )
            return response.data
        }catch(error){
            return rejectWithValue(error.response.data)
        }
    }
   );

   const cartSlice = createSlice({
    name:"cart",
    initialState:{
        cart:loadCartFromStorage(),
        loading:false,
        error:null,
    },
    reducers:{
        clearCart:(state)=>{
            state.cart= {products:[]};
            localStorage.removeItem("cart")
        },
    },
    extraReducers:(builder)=>{
        builder
        .addCase(FetchCart.pending,(state)=>{
            state.loading= true;
            state.error= null
        })
        .addCase(FetchCart.fulfilled,(state,action)=>{
            state.loading= false;
            state.cart=action.payload;
            saveCartToStorage(action.payload)
        })
        .addCase(FetchCart.rejected,(state,action)=>{
            state.loading=false;
            state.error= action.error.message || "failed to fetch cart"
        })
        .addCase(addtoCart.pending,(state)=>{
            state.loading= true;
            state.error= null
        })
        .addCase(addtoCart.fulfilled,(state,action)=>{
            state.loading= false;
            state.cart=action.payload;
            saveCartToStorage(action.payload)
        })
        .addCase(addtoCart.rejected,(state,action)=>{
            state.loading=false;
            state.error= action.payload?.message || "failed to add to cart"
        })
        .addCase(updateCartItemQuantity.pending,(state)=>{
            state.loading= true;
            state.error= null
        })
        .addCase(updateCartItemQuantity.fulfilled,(state,action)=>{
            state.loading= false;
            state.cart=action.payload;
            saveCartToStorage(action.payload)
        })
        .addCase(updateCartItemQuantity.rejected,(state,action)=>{
            state.loading=false;
            state.error= action.payload?.message || "failed to update item quantity "
        })
        .addCase(removeFromCart.pending,(state)=>{
            state.loading= true;
            state.error= null
        })
        .addCase(removeFromCart.fulfilled,(state,action)=>{
            state.loading= false;
            state.cart=action.payload;
            saveCartToStorage(action.payload)
        })
        .addCase(removeFromCart.rejected,(state,action)=>{
            state.loading=false;
            state.error= action.payload?.message || "failed to remove item"
        })
        .addCase(mergeCart.pending,(state)=>{
            state.loading= true;
            state.error= null
        })
        .addCase(mergeCart.fulfilled,(state,action)=>{
            state.loading= false;
            state.cart=action.payload;
            saveCartToStorage(action.payload)
        })
        .addCase(mergeCart.rejected,(state,action)=>{
            state.loading=false;
            state.error= action.payload?.message || "failed to merge cart"
        })

   },
})

export const {clearCart}= cartSlice.actions;
export default cartSlice.reducer;

*/