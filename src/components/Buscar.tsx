import React, { useState } from 'react';

interface Props {
  onBuscar: (query: string) => void;
}

const Buscar: React.FC<Props> = ({ onBuscar }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const texto = query.trim();
    if (texto !== '') {
      onBuscar(texto);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar filme..."
        style={{ padding: '0.5rem', width: '80%' }}
      />
      <button type="submit" style={{ padding: '0.5rem', marginLeft: '0.5rem' }}>
        Buscar
      </button>
    </form>
  );
};

export default Buscar;
