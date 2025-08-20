import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import PaymentInfo from "./PaymentInfo";
import { FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";


export default function Navbar({
  cartItems,
  onRemove,
  onUpdateQuantity,
  onClearCart,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleCart = () => setShowCart((prev) => !prev);

  return (
    <>
      {/* Ícono, hamburguesa y carrito */}
      <div className="fixed top-4 left-4 z-50 flex items-center gap-4">
        <button
          onClick={toggleMenu}
          className="focus:outline-none"
          aria-label="Toggle menu"
        >
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </div>
        </button>
      </div>

      {/* Botón carrito */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={toggleCart}
          className="text-white hover:text-yellow-400 relative"
        >
          <ShoppingCart size={28} />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartItems.reduce((acc, item) => acc + item.cantidad, 0)}
            </span>
          )}
        </button>
      </div>

      {/* Carrito desplegable */}
      {showCart && (
        <div className="fixed top-16 right-4 z-50 bg-white text-black p-4 shadow-lg rounded-lg w-80 max-h-[70vh] overflow-auto">
          <h3 className="text-lg font-semibold mb-3">Carrito</h3>
          {cartItems.length === 0 ? (
            <p className="text-sm">El carrito está vacío.</p>
          ) : (
            <>
              {cartItems.map((item, index) => (
                <div key={index} className="flex gap-3 items-center mb-3">
                  <img
                    src={item.imagen}
                    alt={item.titulo}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex flex-col flex-grow">
                    <span className="font-semibold">{item.titulo}</span>
                    <span className="text-sm text-gray-600">
                      ${item.precio} c/u
                    </span>
                    <span className="text-sm text-gray-800">
                      Subtotal: ${item.precio * item.cantidad}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 items-center">
                    <div className="flex gap-1">
                      <button
                        onClick={() => onUpdateQuantity(item.titulo, -1)}
                        className="px-2 bg-gray-300 rounded"
                      >
                        -
                      </button>
                      <span className="px-2">{item.cantidad}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.titulo, 1)}
                        className="px-2 bg-gray-300 rounded"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.titulo)}
                      className="text-xs text-red-500 mt-1"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}

              <div className="border-t border-gray-300 pt-2 mt-2">
                <p className="font-bold text-right">
                  Total: $
                  {cartItems.reduce(
                    (total, item) => total + item.precio * item.cantidad,
                    0
                  )}
                </p>
              </div>

              <div className="flex justify-center my-4">
                {/* Pasamos cartItems y onClearCart al componente PaymentInfo */}
                <PaymentInfo cartItems={cartItems} onClearCart={onClearCart} />
              </div>

              <button
                onClick={onClearCart}
                className="w-full mt-3 bg-red-500 text-white py-1 rounded"
              >
                Vaciar carrito
              </button>
            </>
          )}
        </div>
      )}

      {/* Fondo oscuro cuando el menú está abierto */}
      {isOpen && (
        <div
          className="fixed inset-0 backdrop-blur-sm z-40"
          onClick={toggleMenu}
        />
      )}


      {/* Menú lateral */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="px-6 py-5 text-lg font-semibold border-b border-gray-700">
          Menú
        </div>
        <ul className="flex flex-col p-4 gap-4">
          <li>
            <a
              href="#Empanadas"
              className="hover:text-yellow-400"
              onClick={toggleMenu}
            >
              Productos
            </a>
          </li>
          <li>
            <a href="/" className="hover:text-yellow-400" onClick={toggleMenu}>
              Inicio
            </a>
          </li>
          <li>
            <a
              href="https://wa.me/543541221485"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-400"
              onClick={toggleMenu}
            >
              Contacto
            </a>
          </li>
        </ul>
        {/* Íconos abajo */}
        <div className="absolute bottom-4 left-0 w-full flex justify-center gap-6 px-6">
          <a
            href="https://www.instagram.com/entreamigos_empanadas_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-pink-500 text-4xl p-2 rounded-full hover:bg-pink-100 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.tiktok.com/@entreamigos.empanadas"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-black text-4xl p-2 rounded-full hover:bg-gray-300 transition"
          >
            <SiTiktok />
          </a>
        </div>

      </div>
    </>
  );
}