import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { StoreLayout } from './components/layout/StoreLayout';
import { Home } from './pages/Home';
import { Collection } from './pages/Collection';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { FAQ } from './pages/FAQ';
import { ShippingPolicy } from './pages/ShippingPolicy';
import { ReturnsPolicy } from './pages/ReturnsPolicy';
import { Contact } from './pages/Contact';
import { Account } from './pages/Account';
import { ComingSoonPage } from './pages/ComingSoonPage';

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          {/* Preserved 3D Rotating Logo Coming Soon Page */}
          <Route path="/coming-soon" element={<ComingSoonPage />} />

          {/* Full Streetwear Storefront Routes */}
          <Route
            path="/*"
            element={
              <StoreLayout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/collections" element={<Collection />} />
                  <Route path="/collections/:slug" element={<Collection />} />
                  <Route path="/products/:slug" element={<ProductDetail />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/shipping" element={<ShippingPolicy />} />
                  <Route path="/returns" element={<ReturnsPolicy />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/account/login" element={<Account />} />
                  {/* Catch-all fallback to Home */}
                  <Route path="*" element={<Home />} />
                </Routes>
              </StoreLayout>
            }
          />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
