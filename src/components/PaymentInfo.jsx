import { useState } from "react";
import { X } from "lucide-react";
import mercadoPagoLogo from "/img/mercadopago.png"; 

export default function PaymentInfo() {
  const [visible, setVisible] = useState(false);

  const toggleInfo = () => setVisible(!visible);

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
            </div>
          </div>
        </div>
      )}
    </>
  );
}