// googleSheetsService.js
// Configuración para conectar con Google Sheets

// URL de tu Google Apps Script (la obtienes después de crear el script)
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/a/macros/iresm.edu.ar/s/AKfycbz7auzEf9T38Dt21xPsqHP7P1Np9mbJq_HamrxemiGm6F3dShgsHT4m_7GNCmHaCNX1/execI';

export const sendToGoogleSheets = async (cartItems) => {
  try {
    // Calcular el total
    const total = cartItems.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    // Preparar los datos
    const saleData = {
      fecha: new Date().toLocaleDateString('es-AR'),
      hora: new Date().toLocaleTimeString('es-AR'),
      productos: cartItems.map(item => ({
        nombre: item.titulo,
        cantidad: item.cantidad,
        precioUnitario: item.precio,
        subtotal: item.precio * item.cantidad
      })),
      total: total,
      timestamp: new Date().toISOString()
    };

    // Enviar datos a Google Sheets
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Importante para Google Apps Script
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(saleData)
    });

    return { success: true };
  } catch (error) {
    console.error('Error enviando datos a Google Sheets:', error);
    return { success: false, error: error.message };
  }
};

// Función alternativa usando Google Sheets como CSV (más simple pero menos robusta)
export const sendToGoogleSheetsCSV = async (cartItems) => {
  try {
    // URL del formulario de Google (método alternativo más simple)
    const FORM_URL = 'TU_URL_DEL_FORMULARIO_GOOGLE_AQUI';
    
    const total = cartItems.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    // Crear string con los productos
    const productosString = cartItems.map(item => 
      `${item.titulo} (x${item.cantidad}) - $${item.precio * item.cantidad}`
    ).join(', ');

    const formData = new FormData();
    formData.append('entry.XXXXXX', new Date().toLocaleDateString('es-AR')); // Campo fecha
    formData.append('entry.YYYYYY', new Date().toLocaleTimeString('es-AR')); // Campo hora  
    formData.append('entry.ZZZZZZ', productosString); // Campo productos
    formData.append('entry.WWWWWW', total); // Campo total

    await fetch(FORM_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    });

    return { success: true };
  } catch (error) {
    console.error('Error enviando a Google Forms:', error);
    return { success: false, error: error.message };
  }
};