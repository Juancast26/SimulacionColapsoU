import React, { useState } from 'react';
import './App.css'; 

function App() {
 
  const [productData, setProductData] = useState({
    name: '',
    code: '',
    value: '', 
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState([]);

  
  const formatCurrency = (value) => {
    const cleanValue = value.replace(/[^0-9]/g, '');
    const numberValue = parseInt(cleanValue, 10);
    
    if (isNaN(numberValue) || numberValue === 0) {
      return ''; 
    }

    return numberValue.toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'value') {
        const numericInput = value.replace(/[^0-9]/g, '');
        
        setProductData(prevState => ({
          ...prevState,
          [name]: numericInput, 
        }));
    } else {
        setProductData(prevState => ({
          ...prevState,
          [name]: value,
        }));
    }
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setMessages([]);

    const successMessage = "producto registrado correctamente"; 
    
    for (let i = 1; i <= 1000000; i++) {
      setMessages(prevMessages => [...prevMessages, successMessage]); 
    }

    setIsProcessing(false);
  };
  
  const displayValue = formatCurrency(productData.value);

  return (
    <div className="app-container">
      <div className="form-card">
        
        <div className="form-header">
          <h1>Registrar Nuevo Producto </h1>
          <p>Ingresa los datos del producto</p>
        </div>

        <form onSubmit={handleCreateProduct} className="product-form">
          <div className="input-group">
            <label htmlFor="name">Nombre del Producto</label>
            <input type="text" id="name" name="name" value={productData.name} onChange={handleChange} placeholder="Ej: Laptop Gamer" required />
          </div>

          <div className="input-group">
            <label htmlFor="code">Código</label>
            <input type="text" id="code" name="code" value={productData.code} onChange={handleChange} placeholder="Ej: LG-001" required />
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

          <button type="submit" disabled={isProcessing}>
            {isProcessing ? 'Colapsando CPU...' : 'Iniciar Colapso Simulado'}
          </button>
        </form>
        
        {/* Aquí se mostrarán los mensajes (los 1,000,000 de mensajes si no se congela antes) */}
        <div className="message-container">
          {messages.map((msg, index) => (
            <p key={index} className="success-message">{msg}</p>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;