import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_KEY = '59c454bcd773247c12f0c2a6c1434fa2';

interface FilmeDetalhes {
  id: number;
  title: string;
  release_date: string;
  vote_average: number;
  overview: string;
  poster_path: string | null;
  // você pode adicionar mais campos se quiser
}

const DetalhesPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [filme, setFilme] = useState<FilmeDetalhes | null>(null);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const buscarDetalhes = async () => {
      setLoading(true);
      setErro('');
      try {
        const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=pt-BR`;
        const resp = await fetch(url);
        if (!resp.ok) {
          throw new Error('Erro na resposta da API');
        }
        const data: FilmeDetalhes = await resp.json();
        setFilme(data);
      } catch (err) {
        console.error(err);
        setErro('Erro ao buscar detalhes do filme.');
      } finally {
        setLoading(false);
      }
    };

    if (id) buscarDetalhes();
  }, [id]);

  if (loading) return <p>Carregando detalhes...</p>;
  if (erro) return <p style={{ color: 'red' }}>{erro}</p>;
  if (!filme) return <p>Filme não encontrado.</p>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>{filme.title}</h2>
      <p><strong>Lançamento:</strong> {filme.release_date}</p>
      <p><strong>Avaliação:</strong> {filme.vote_average}</p>
      <p><strong>Sinopse:</strong> {filme.overview}</p>
      {filme.poster_path && (
        <img
          src={`https://image.tmdb.org/t/p/w300${filme.poster_path}`}
          alt={filme.title}
          style={{ marginTop: '1rem' }}
        />
      )}
      <br />
      <Link to="/" style={{ marginTop: '1rem', display: 'inline-block' }}>← Voltar para a busca</Link>
    </div>
  );
};

export default DetalhesPage;
