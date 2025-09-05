import React from 'react';

interface Props {
  tema: 'claro' | 'escuro';
  alternarTema: () => void;
}

const TemaToggle: React.FC<Props> = ({ tema, alternarTema }) => {
  return (
    <button onClick={alternarTema} style={{ marginBottom: '1rem' }}>
      Mudar para tema {tema === 'claro' ? 'escuro' : 'claro'}
    </button>
  );
};

export default TemaToggle;

