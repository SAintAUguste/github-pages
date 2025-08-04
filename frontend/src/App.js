import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    // Faire défiler vers la section des produits
    document.getElementById('products')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <div className="App min-h-screen bg-white">
      <Header 
        onCartClick={handleCartToggle}
        onSearch={handleSearch}
      />
      
      <main>
        <Hero />
        <ProductGrid searchTerm={searchTerm} />
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <Toaster />
    </div>
  );
}

export default App;