import { useEffect, useState } from 'react';
import CharactersPage from './pages/CharactersPage.jsx';
import EpisodesPage from './pages/EpisodesPage.jsx';

const ROUTES = { '#/personagens': 'characters', '#/episodios': 'episodes' };

function currentView() {
  return ROUTES[window.location.hash] ?? 'characters';
}

export default function App() {
  const [view, setView] = useState(currentView);

  useEffect(() => {
    const onHash = () => setView(currentView());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛸 Rick and Morty <span>Dashboard</span></h1>
        <nav aria-label="Navegação principal">
          <a href="#/personagens" className={view === 'characters' ? 'active' : ''} aria-current={view === 'characters' ? 'page' : undefined}>
            Personagens
          </a>
          <a href="#/episodios" className={view === 'episodes' ? 'active' : ''} aria-current={view === 'episodes' ? 'page' : undefined}>
            Episódios
          </a>
        </nav>
      </header>

      <main>{view === 'characters' ? <CharactersPage /> : <EpisodesPage />}</main>

      <footer className="app-footer">
        Dados fornecidos pela <a href="https://rickandmortyapi.com/" target="_blank" rel="noreferrer">Rick and Morty API</a>.
      </footer>
    </div>
  );
}
