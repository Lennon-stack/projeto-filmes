import React from 'react';
import { Link } from 'react-router-dom';
import { Filme } from '../types/Filme';

interface Props {
  filme: Filme;
  isFavorito: boolean;
  toggleFavorito: (filme: Filme) => void;
}

const FilmeCard: React.FC<Props> = ({ filme, isFavorito, toggleFavorito }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col items-center text-center p-4 transition hover:shadow-lg">
      {filme.poster ? (
        <img
          src={filme.poster}
          alt={filme.titulo}
          className="w-full h-60 object-cover rounded"
        />
      ) : (
        <div className="w-full h-60 bg-gray-200 flex items-center justify-center text-gray-500">
          Sem imagem
        </div>
      )}

      <h3 className="text-lg font-semibold mt-4">{filme.titulo}</h3>
      <p className="text-sm text-gray-500 mb-2">{filme.ano}</p>

      <Link
        to={`/filme/${filme.id}`}
        className="text-blue-600 hover:underline mb-2"
      >
        Ver Detalhes
      </Link>

      <button
  onClick={() => toggleFavorito(filme)}
  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition ${
    isFavorito
      ? 'bg-yellow-400 text-white hover:bg-yellow-500'
      : 'bg-blue-300 text-white hover:bg-blue-400'
  }`}
>
  <span className="text-lg">
    {isFavorito ? '⭐️' : '☆'}
  </span>
  {isFavorito ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
</button>
    </div>
  );
};

export default FilmeCard;
