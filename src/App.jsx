import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductsSection from "./components/ProductsSection";

export default function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
      console.log('Item recibido', item);
    
    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.titulo === item.titulo);
      if (existing) {
        return prevItems.map((i) =>
          i.titulo === item.titulo ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      } else {
        return [...prevItems, { ...item, cantidad: 1 }];
      }
    });
  };

  const handleRemoveFromCart = (titulo) => {
    setCartItems((items) => items.filter((i) => i.titulo !== titulo));
  };

  const handleUpdateQuantity = (titulo, delta) => {
    setCartItems((items) =>
      items
        .map((i) =>
          i.titulo === titulo ? { ...i, cantidad: i.cantidad + delta } : i
        )
        .filter((i) => i.cantidad > 0)
    );
  };

  const handleClearCart = () => setCartItems([]);

  return (
    <>
     <Navbar
        cartItems={cartItems}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />
     <Hero/>
     <ProductsSection onAddToCart={handleAddToCart} />

    </>
  )
}
 
