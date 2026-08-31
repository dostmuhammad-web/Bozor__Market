import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { FavoriteProvider } from './context/FavoriteContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import Favorites from './pages/Favorites.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
export default function App(){
  return (
    <AuthProvider><CartProvider><FavoriteProvider>
      <HashRouter>
        <Header/>
        <main style={{minHeight:'60vh'}}>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/products" element={<Products/>} />
            <Route path="/products/:id" element={<ProductDetails/>} />
            <Route path="/cart" element={<ProtectedRoute><Cart/></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><Checkout/></ProtectedRoute>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />
            <Route path="/favorites" element={<ProtectedRoute><Favorites/></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer/>
      </HashRouter>
    </FavoriteProvider></CartProvider></AuthProvider>
  );
}
