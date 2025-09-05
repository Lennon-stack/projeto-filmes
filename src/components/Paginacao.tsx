import React from 'react';

interface Props {
  paginaAtual: number;
  onAnterior: () => void;
  onProxima: () => void;
}

const Paginacao: React.FC<Props> = ({ paginaAtual, onAnterior, onProxima }) => (
  <div style={{ marginTop: '1rem' }}>
    <button onClick={onAnterior} disabled={paginaAtual === 1}>
      ⬅️ Anterior
    </button>
    <span style={{ margin: '0 1rem' }}>Página {paginaAtual}</span>
    <button onClick={onProxima}>Próxima ➡️</button>
  </div>
);

export default Paginacao;
