import { useState } from 'react';
import { fetchEpisodes } from '../services/api.js';
import { usePaginatedResource } from '../hooks/usePaginatedResource.js';
import EpisodeCard from '../components/EpisodeCard.jsx';
import Pagination from '../components/Pagination.jsx';
import { EmptyState, ErrorState, Loading } from '../components/StatusMessages.jsx';

const INITIAL_FILTERS = { name: '', episode: '' };

export default function EpisodesPage() {
  const [form, setForm] = useState(INITIAL_FILTERS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const { loading, error, data } = usePaginatedResource(fetchEpisodes, page, filters, reloadKey);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setFilters(form);
    setReloadKey((k) => k + 1);
  };
  const handleClear = () => {
    setForm(INITIAL_FILTERS);
    setFilters(INITIAL_FILTERS);
    setPage(1);
  };
  const goTo = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const results = data?.results ?? [];

  return (
    <section aria-labelledby="titulo-episodios">
      <h2 id="titulo-episodios">Episódios</h2>

      <form className="filters" onSubmit={handleSubmit}>
        <label>
          Nome
          <input type="search" name="name" value={form.name} onChange={handleChange} placeholder="Ex.: Pilot" />
        </label>
        <label>
          Código do episódio
          <input type="text" name="episode" value={form.episode} onChange={handleChange} placeholder="Ex.: S01 ou S01E01" />
        </label>
        <div className="filter-actions">
          <button type="submit" className="btn btn-primary">Buscar</button>
          <button type="button" className="btn" onClick={handleClear}>Limpar</button>
        </div>
      </form>

      {loading && <Loading label="Carregando episódios..." />}
      {!loading && error && <ErrorState message={error} onRetry={() => setReloadKey((k) => k + 1)} />}
      {!loading && !error && results.length === 0 && (
        <EmptyState message="Nenhum episódio encontrado para os filtros informados." />
      )}
      {!loading && !error && results.length > 0 && (
        <>
          <div className="grid grid-episodes">
            {results.map((ep) => <EpisodeCard key={ep.id} episode={ep} />)}
          </div>
          <Pagination page={page} pages={data.info.pages} count={data.info.count} onChange={goTo} />
        </>
      )}
    </section>
  );
}
