import React, { useState } from 'react';
import './App.css';

function App() {
  // El 'value' se almacena como una cadena de texto sin formato (solo dígitos)
  const [productData, setProductData] = useState({
    name: '',
    code: '',
    value: '', // Almacena la entrada de usuario sin formato (ej: "1500000")
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState([]);

  // Formatear el valor a moneda (usa la cadena de dígitos puros del estado)
  const formatCurrency = (value) => {
    const cleanValue = value.replace(/[^0-9]/g, '');
    const numberValue = parseInt(cleanValue, 10);

    if (isNaN(numberValue) || numberValue === 0) return '';

    return numberValue.toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  // 📝 Manejar cambios del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'value') {
      const numericInput = value.replace(/[^0-9]/g, '');
      setProductData((prev) => ({ ...prev, [name]: numericInput }));
    } else {
      setProductData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🚨 FUNCIÓN DE COLAPSO SOLICITADA 🚨
  const handleCreateProduct = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setMessages([]);

    // 1. MENSAJE FINAL SOLICITADO
    const successMessage = "producto registrado correctamente"; 
    
    // 2. BUCLE BLOQUEANTE SÍNCRONO DE 1,000,000 DE ITERACIONES
    // Esta operación síncrona de alto volumen de actualizaciones de estado
    // forzará el bloqueo y la congelación del navegador temporalmente.
    for (let i = 1; i <= 1000000; i++) {
      // El navegador se congelará intentando procesar 1 millón de estas llamadas.
      setMessages(prevMessages => [...prevMessages, successMessage]); 
    }

    // El hilo solo se libera aquí una vez que el bucle de 1 millón termina,
    // o el navegador se ha colapsado o ha optimizado/descartado las llamadas.
    setIsProcessing(false);
  };
  
  // Obtenemos el valor formateado ($ 1.500.000) para MOSTRAR en el input
  const displayValue = formatCurrency(productData.value);

  return (
    <div className="app-container">
      <div className="form-card">
        <div className="form-header">
          <h1>Registrar Nuevo Producto</h1>
          <p>Ingresa los datos del producto</p>
        </div>

        <form className="product-form">
          <div className="input-group">
            <label htmlFor="name">Nombre del Producto</label>
            <input
              type="text"
              id="name"
              name="name"
              value={productData.name}
              onChange={handleChange}
              placeholder="Ej: Laptop Gamer"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="code">Código</label>
            <input
              type="text"
              id="code"
              name="code"
              value={productData.code}
              onChange={handleChange}
              placeholder="Ej: LG-001"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="value">Valor</label>
            <input
              type="text"
              id="value"
              name="value"
              value={displayValue}
              onChange={handleChange}
              placeholder="Ej: $ 1.500.000"
              required
            />
          </div>

          {/* 🧠 Botones separados */}
          <div className="button-group">
            <button
              type="button"
              onClick={handleCollapseSimulation}
              disabled={isProcessing}
              className="collapse-btn"
            >
              {isProcessing ? 'Colapsando...' : 'Simulación Colapso'}
            </button>

            <button
              type="button"
              onClick={handleStableSimulation}
              disabled={isProcessing}
              className="stable-btn"
            >
              {isProcessing ? 'Procesando...' : 'Simulación Estable'}
            </button>
          </div>
        </form>
        
        {/* Aquí se mostrarán los mensajes (los 1,000,000 de mensajes si no se congela antes) */}
        <div className="message-container">
          {messages.map((msg, index) => (
            // Nota: Aquí el index es crucial para el rendimiento si se llega a 1M
            <p key={index} className="success-message">{msg}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
