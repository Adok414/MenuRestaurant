import './App.css';
import Menu from './components/Menu';
import bgImage from './images/4.jpg';
import { useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Себетке қосу
  const addToCart = (item) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // Санын көбейту
  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  // Санын азайту
  const decreaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
        : item
    ));
  };

  // Тауарды жою
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="relative z-10">
        <Menu addToCart={addToCart} openCart={() => setIsCartOpen(true)} />

        {/* Себет модалі */}
        {isCartOpen && (
          <div className="fixed inset-0 bg-black/70 bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-96 max-h-[80vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">Себет</h2>

              {cart.length === 0 ? (
                <p>Себет бос</p>
              ) : (
                <ul className="space-y-3">
                  {cart.map((item) => (
                    <li key={item.id} className="flex justify-between items-center border-b pb-2">
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          {item.price} × {item.quantity}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                          >-</button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                          >+</button>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded mb-1"
                        />
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 text-sm hover:underline"
                        >
                          Жою
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex justify-between items-center">
                <p className="font-bold">
                  Барлығы:{" "}
                  {cart.reduce((total, item) => {
                    const priceNumber = parseInt(item.price);
                    return total + priceNumber * item.quantity;
                  }, 0)} ₸
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Жабу
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
