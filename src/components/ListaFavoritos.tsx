import React from 'react';
import { Filme } from '../types/Filme';

interface Props {
  favoritos: Filme[];
  removerFavorito: (id: number) => void;
}

const ListaFavoritos: React.FC<Props> = ({ favoritos, removerFavorito }) => (
  <div style={{ marginTop: '2rem' }}>
    <h2>🎥 Meus Favoritos</h2>
    {favoritos.length === 0 ? (
      <p>Nenhum filme adicionado.</p>
    ) : (
      favoritos.map((filme) => (
        <div key={filme.id} style={{ marginBottom: '1rem' }}>
          <strong>{filme.titulo}</strong> ({filme.ano})
          <br />
          {filme.poster && <img src={filme.poster} alt={filme.titulo} style={{ height: '100px' }} />}
          <br />
          <button onClick={() => removerFavorito(filme.id)}>Remover</button>
        </div>
      ))
    )}
  </div>
);

export default ListaFavoritos;
