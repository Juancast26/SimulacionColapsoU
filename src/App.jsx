import React, { useState } from 'react';
import './App.css';

function App() {
  // Estado del producto
  const [productData, setProductData] = useState({
    name: '',
    code: '',
    value: '',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState([]);

  // 🧮 Formatear el valor a moneda (pesos colombianos)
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

  // 🚨 FUNCIÓN DE SIMULACIÓN DE COLAPSO 🚨
  const handleCollapseSimulation = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setMessages([]);

    const successMessage = "producto registrado correctamente";

    // ❗ Este bucle bloquea el hilo principal — simula un colapso.
    for (let i = 1; i <= 1000000; i++) {
      setMessages((prevMessages) => [...prevMessages, successMessage]);
    }

    setIsProcessing(false);
  };

  // 🟢 FUNCIÓN ESTABLE — Simulación Asíncrona 🟢
  const handleStableSimulation = async (e) => {
    e.preventDefault();
    setMessages([]);
    setIsProcessing(true);

    const successMessage = "producto registrado correctamente";
    const duration = 3000; // 3 segundos

    await new Promise((resolve) => setTimeout(resolve, duration));

    setIsProcessing(false);
    setMessages([
      `✅ ${successMessage}.`,
      `Proceso finalizado sin colapso (duración: ${duration} ms).`,
    ]);
  };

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

        {/* Mensajes */}
        <div className="message-container">
          {messages.map((msg, index) => (
            <p
              key={index}
              className={
                msg.startsWith('✅') ? 'success-message' : 'error-message'
              }
            >
              {msg}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
