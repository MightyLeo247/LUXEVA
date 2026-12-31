import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Layout Imports
import TopBar from './components/layout/TopBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';

// Page Imports
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Lookbook from './pages/Lookbook';
import Contact from './pages/Contact';

function App() {
return (
<CartProvider>
<Router>
<TopBar />
<Navbar />

<main>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/shop" element={<Shop />} />
<Route path="/product/:id" element={<ProductDetail />} />
<Route path="/about" element={<About />} />
<Route path="/lookbook" element={<Lookbook />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>

<Footer />
<CartDrawer />
</Router>
</CartProvider>
);
}

export default App;
