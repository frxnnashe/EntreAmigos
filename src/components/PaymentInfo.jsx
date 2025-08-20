import { useState } from "react";
import { X } from "lucide-react";
import mercadoPagoLogo from "/img/mercadopago.png";
import { sendToGoogleSheets } from "../services/googleSheetsService";

export default function PaymentInfo({ cartItems, onClearCart }) {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleInfo = () => setVisible(!visible);

  const handlePayment = async () => {
    if (!cartItems || cartItems.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    setLoading(true);
    
    try {
      // Enviar datos a Google Sheets
      const result = await sendToGoogleSheets(cartItems);
      
      if (result.success) {
        // Limpiar el carrito
        onClearCart();
        // Cerrar el modal
        setVisible(false);
        // Mostrar mensaje de éxito
        alert('¡Compra registrada exitosamente! ✅\nLa venta se ha guardado en Google Sheets.');
      } else {
        // Si falla, mostrar error pero aún así limpiar carrito como backup
        alert('⚠️ Hubo un problema al registrar la venta en Google Sheets, pero tu pedido está procesado.');
        onClearCart();
        setVisible(false);
      }
    } catch (error) {
      console.error('Error al procesar el pago:', error);
      alert('⚠️ Error al registrar la venta. Por favor, contacta al administrador.');
    }
    
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={toggleInfo}
        className="group relative inline-flex items-center justify-center px-6 py-2 overflow-hidden font-medium text-white transition-all duration-300 bg-black rounded-xl hover:bg-white hover:text-black"
      >
        <span className="absolute left-0 block w-full h-0 transition-all bg-yellow-400 opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
        <span className="relative z-10">Pagar Ahora</span>
      </button>

      {visible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
            <button
              onClick={toggleInfo}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              disabled={loading}
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <img
                src={mercadoPagoLogo}
                alt="Mercado Pago"
                className="h-24 mb-2"
              />
              <h2 className="text-xl font-semibold mb-2">Francisco Rocchia</h2>
              <p className="text-sm text-gray-700">CVU: <strong>0000003100075117942640</strong></p>
              <p className="text-sm text-gray-700">Alias: <strong>franciscorocchia</strong></p>
              <p className="text-sm text-gray-700">CUIT/CUIL: <strong>20486716844</strong></p>
              <p className="mt-2 text-xs text-gray-500">Cuenta de Mercado Pago</p>
              
              {/* Mostrar total del carrito */}
              {cartItems && cartItems.length > 0 && (
                <div className="mt-3 p-2 bg-gray-100 rounded-lg w-full">
                  <p className="text-sm font-semibold">
                    Total a pagar: ${cartItems.reduce((total, item) => total + item.precio * item.cantidad, 0)}
                  </p>
                </div>
              )}
              
              {/* Botón para confirmar el pago */}
              <button
                onClick={handlePayment}
                disabled={loading}
                className={`mt-4 w-full py-2 px-4 rounded-lg text-white transition-colors ${
                  loading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Registrando venta...
                  </div>
                ) : (
                  'Confirmar Pago y Registrar Venta'
                )}
              </button>
              
              <p className="text-xs text-gray-500 mt-2">
                La venta se registrará automáticamente en Google Sheets
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}