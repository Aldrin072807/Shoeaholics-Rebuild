import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Bag from "./pages/Bag";

function App() {
  const [bagItems, setBagItems] = useState([]);

  const handleAddToBag = (product) => {
    setBagItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromBag = (productId) => {
    setBagItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar bagCount={totalBagCount} />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home onAddToBag={handleAddToBag} />} />
            <Route path="/shop" element={<Shop onAddToBag={handleAddToBag} />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/bag"
              element={
                <Bag
                  bagItems={bagItems}
                  onRemoveFromBag={handleRemoveFromBag}
                  onClearBag={handleClearBag}
                />
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;