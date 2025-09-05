import React, { useEffect, useState } from 'react';
import Buscar from '../components/Buscar';
import FilmeCard from '../components/FilmeCard';
import Paginacao from '../components/Paginacao';
import ListaFavoritos from '../components/ListaFavoritos';
import { Filme } from '../types/Filme';

const API_KEY = '59c454bcd773247c12f0c2a6c1434fa2';

const Home: React.FC = () => {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [favoritos, setFavoritos] = useState<Filme[]>([]);
  const [pagina, setPagina] = useState(1);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const favoritosSalvos = localStorage.getItem('favoritos');
    if (favoritosSalvos) {
      setFavoritos(JSON.parse(favoritosSalvos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  const buscarFilmesPopulares = async (paginaAtual = 1) => {
    setLoading(true);
    setErro('');
    try {
      const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${paginaAtual}&language=pt-BR`;
      const resp = await fetch(url);
      const data = await resp.json();

      if (data.results) {
        const filmesConvertidos: Filme[] = data.results.map((f: any) => ({
          id: f.id,
          titulo: f.title,
          ano: f.release_date ? f.release_date.substring(0, 4) : 'N/A',
          poster: f.poster_path ? `https://image.tmdb.org/t/p/w200${f.poster_path}` : null,
        }));
        setFilmes(filmesConvertidos);
        setPagina(paginaAtual);
        setQuery('');
      } else {
        setErro('Nenhum filme popular encontrado.');
        setFilmes([]);
      }
    } catch (err) {
      console.error(err);
      setErro('Erro ao buscar filmes populares.');
    } finally {
      setLoading(false);
    }
  };

  const buscarFilmes = async (busca: string, paginaAtual = 1) => {
    if (!busca.trim()) return;
    setLoading(true);
    setErro('');
    try {
      const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(busca)}&page=${paginaAtual}&language=pt-BR`;
      const resp = await fetch(url);
      const data = await resp.json();

      if (data.results) {
        const filmesConvertidos: Filme[] = data.results.map((f: any) => ({
          id: f.id,
          titulo: f.title,
          ano: f.release_date ? f.release_date.substring(0, 4) : 'N/A',
          poster: f.poster_path ? `https://image.tmdb.org/t/p/w200${f.poster_path}` : null,
        }));
        setFilmes(filmesConvertidos);
        setPagina(paginaAtual);
        setQuery(busca);
      } else {
        setErro('Nenhum resultado encontrado.');
        setFilmes([]);
      }
    } catch (err) {
      console.error(err);
      setErro('Erro ao buscar filmes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    buscarFilmesPopulares();
  }, []);

  const toggleFavorito = (filme: Filme) => {
    const existe = favoritos.find((f) => f.id === filme.id);
    if (existe) {
      setFavoritos(favoritos.filter((f) => f.id !== filme.id));
    } else {
      setFavoritos([...favoritos, filme]);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-center mb-6">🎬 Meus Filmes Favoritos</h1>

      <Buscar onBuscar={(busca) => buscarFilmes(busca, 1)} />

      {loading && <p className="text-center mt-4">Carregando...</p>}
      {erro && <p className="text-center text-red-600 mt-4">{erro}</p>}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-6">
        {filmes.map((filme) => (
          <FilmeCard
            key={filme.id}
            filme={filme}
            isFavorito={favoritos.some((f) => f.id === filme.id)}
            toggleFavorito={toggleFavorito}
          />
        ))}
      </div>

      {filmes.length > 0 && (
        <Paginacao
          paginaAtual={pagina}
          onAnterior={() => {
            if (query) {
              buscarFilmes(query, pagina - 1);
            } else {
              buscarFilmesPopulares(pagina - 1);
            }
          }}
          onProxima={() => {
            if (query) {
              buscarFilmes(query, pagina + 1);
            } else {
              buscarFilmesPopulares(pagina + 1);
            }
          }}
        />
      )}

      <ListaFavoritos
        favoritos={favoritos}
        removerFavorito={(id) => setFavoritos(favoritos.filter((f) => f.id !== id))}
      />
    </div>
  );
};

export default Home;
