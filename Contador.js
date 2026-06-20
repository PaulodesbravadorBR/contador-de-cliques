import React, { useState } from 'react';

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '4rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Contador: {count}</h1>
      <button
        onClick={incrementarContador}
        style={{
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          cursor: 'pointer',
          border: 'none',
          borderRadius: '6px',
          backgroundColor: '#282c34',
          color: '#fff'
        }}
      >
        Clique aqui
      </button>
    </div>
  );
};

export default Contador;
