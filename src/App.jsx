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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setMessages([]);

    const successMessage = "El producto se ha registrado exitosamente.";
    for (let i = 1; i <= 1000000; i++) {
      setMessages(prevMessages => [...prevMessages, successMessage]);
    }
  };

  return (
    // Asegúrate de que esta clase esté aplicada al div principal
    <div className="app-container">
      <div className="form-card">
        
        <div className="form-header">
          <h1>Registrar Nuevo Producto</h1>
          <p>Ingresa los datos del producto</p>
        </div>

        <form onSubmit={handleCreateProduct} className="product-form">
          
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
              // --- CORRECCIÓN AQUÍ ---
              // Esta línea faltaba y es la que te permite escribir
              onChange={handleChange}
              placeholder="Ej: LG-001"
              required
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="value">Valor</label>
            <input
              type="number"
              id="value"
              name="value"
              value={productData.value}
              onChange={handleChange}
              placeholder="Ej: 1500"
              required
            />
          </div>

          <button type="submit" disabled={isProcessing}>
            {isProcessing ? 'Procesando...' : 'Guardar Producto'}
          </button>
        </form>
        
        {isProcessing && (
          <div className="message-container">
            {messages.map((msg, index) => (
              <p key={index} className="success-message">{msg}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;