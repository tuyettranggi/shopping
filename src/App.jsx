import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";

import { products } from "./data/products";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <>
      <Header cartCount={cartCount} />

      <Routes>
        <Route
          path="/"
          element={<Home onAddToCart={handleAddToCart} />}
        />

        <Route
          path="/birthday"
          element={
            <CategoryPage
              title="Hoa Sinh Nhật"
              products={products.birthday}
              onAddToCart={handleAddToCart}
            />
          }
        />

        <Route
          path="/opening"
          element={
            <CategoryPage
              title="Hoa Khai Trương"
              products={products.opening}
              onAddToCart={handleAddToCart}
            />
          }
        />

        <Route
          path="/graduation"
          element={
            <CategoryPage
              title="Hoa tốt nghiệp"
              products={products.graduation}
              onAddToCart={handleAddToCart}
            />
          }
        />

        <Route
          path="/soap"
          element={
            <CategoryPage
              title="Hoa sáp"
              products={products.soap}
              onAddToCart={handleAddToCart}
            />
          }
        />

        <Route
          path="/event"
          element={
            <CategoryPage
              title="Hoa sự kiện"
              products={products.event}
              onAddToCart={handleAddToCart}
            />
          }
        />

        <Route
          path="/soap"
          element={
            <CategoryPage
              title="Hoa sap"
              products={products.soap}
            />
          }
        />

        <Route
          path="/product"
          element={
            <ProductDetail onAddToCart={handleAddToCart} />
          }
        />

        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
