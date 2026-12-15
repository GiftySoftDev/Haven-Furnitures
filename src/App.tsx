import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import MobileLayout from "./components/MobileLayout";
import TabLayout from "./components/layout/TabLayout";
import { StoreProvider } from "./store";

import WelcomeScreen from "./pages/WelcomeScreen";
import Home from "./pages/Home";

// Everything past the first two screens is split into its own chunk
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Cart = lazy(() => import("./pages/Cart"));
const Favorites = lazy(() => import("./pages/Favorites"));
const Profile = lazy(() => import("./pages/Profile"));
const Shop = lazy(() => import("./pages/Shop"));
const NotFound = lazy(() => import("./pages/NotFound"));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <BrowserRouter>
    <StoreProvider>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route element={<MobileLayout />}>
            <Route path="/" element={<WelcomeScreen />} />
            <Route element={<TabLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/shop" element={<Shop />} />
            </Route>
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </StoreProvider>
  </BrowserRouter>
);

export default App;
