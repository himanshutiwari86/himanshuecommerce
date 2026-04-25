import { useState } from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import UserLayout from './components/layout/userLayout'
import  Home from './pages/home'
import { Toaster } from 'sonner'
import Login from "./pages/login"
import Register from "./pages/register"
import Profile from "./pages/profile"
import Collectionpages from './pages/collectionpages'
import ProductDetails from './components/product/productdetails'
import CheckOut from './components/cart/CheckOut'
import OrderConfirmationPage from './pages/orderconfirmationpages'
import OrderdetailsPage from './pages/OrderdetailsPage'
import Myorders from './pages/Myorders'
import AdminLayout from './components/admin/adminLayout'
import AdminHomePage from './pages/AdminHomePage'
import UserManagement from './components/admin/UserManagement'
import ProductManagement from './components/admin/ProductManagement'
import EditProductPage from './components/admin/EditProductPage'
import OrderManagement from './components/admin/OrderManagement'
import { Provider } from 'react-redux'
import store from './redux/store'
import ProtectedRoute from './components/common/ProtectedRoute'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Provider store={store}>
  <BrowserRouter>
  <Toaster position="top-right"/>
  <Routes>
    <Route path="/" element={<UserLayout/>}>  
    <Route index element={<Home/>}/>
    <Route path="/profile" element={<Profile/>}/> 
    <Route path="/login" element={<Login/>}/> 
    <Route path="register" element={<Register/>} />
    <Route path="colllections/:collection" element={<Collectionpages/>}/>
    <Route path="product/:id" element={<ProductDetails/>}/>
    <Route path="checkout" element={<CheckOut/>}></Route>
    <Route path='order-confirmation' element={<OrderConfirmationPage/>}  />
    <Route path='order/:id' element={<OrderdetailsPage/>}  />
    <Route path='my-orders' element={<Myorders/>}  />


    </Route>

     <Route path='/admin' element={<ProtectedRoute
      role="admin"
     
     > <AdminLayout/></ProtectedRoute> }>
     <Route index element={<AdminHomePage/>}   />
     <Route path="users"  element={<UserManagement/>}   />
     <Route path="products"  element={<ProductManagement/>}   />
     <Route path="products/:id/edit"  element={<EditProductPage/>}   />
     <Route path="orders"  element={<OrderManagement/>}   />
     
     </Route>
  </Routes>
  
  </BrowserRouter>

    </Provider> 
    </>
  )
}

export default App
