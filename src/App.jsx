import React from "react";
import { Routes, Route } from "react-router-dom";
import ProductDesign from "./components/ProductDesign";
import { forgingProducts } from "./data/data";
import Navbar from "./components/Navbar";

const Home = () => (
  <div className="text-center py-20 text-3xl font-bold">
    Welcome to Ishan Forgings
  </div>
);

const App = () => {
  return (
    <div className="min-h-screen bg-[#F6F7F9]">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Main Products */}
        <Route
          path="/product/:id"
          element={<ProductDesign products={forgingProducts} />}
        />

        {/* Sub-products for ANY product */}
        <Route
          path="/product/:id/:subId"
          element={<ProductDesign products={forgingProducts} />}
        />

        <Route
          path="*"
          element={<h2 className="text-center text-2xl py-20">Page Not Found</h2>}
        />
      </Routes>
    </div>
  );
};

export default App;
