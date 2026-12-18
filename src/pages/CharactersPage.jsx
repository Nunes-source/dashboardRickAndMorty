import { useState } from 'react';
import { fetchCharacters } from '../services/api.js';
import { usePaginatedResource } from '../hooks/usePaginatedResource.js';
import CharacterCard from '../components/CharacterCard.jsx';
import Pagination from '../components/Pagination.jsx';
import { EmptyState, ErrorState, Loading } from '../components/StatusMessages.jsx';

const INITIAL_FILTERS = { name: '', status: '', species: '', gender: '' };

export default function CharactersPage() {
  const [form, setForm] = useState(INITIAL_FILTERS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const { loading, error, data } = usePaginatedResource(fetchCharacters, page, filters, reloadKey);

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
    <section aria-labelledby="titulo-personagens">
      <h2 id="titulo-personagens">Personagens</h2>

      <form className="filters" onSubmit={handleSubmit}>
        <label>
          Nome
          <input type="search" name="name" value={form.name} onChange={handleChange} placeholder="Ex.: Rick" />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="">Todos</option>
            <option value="alive">Vivo</option>
            <option value="dead">Morto</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </label>
        <label>
          Espécie
          <input type="text" name="species" value={form.species} onChange={handleChange} placeholder="Ex.: Human" />
        </label>
        <label>
          Gênero
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">Todos</option>
            <option value="female">Feminino</option>
            <option value="male">Masculino</option>
            <option value="genderless">Sem gênero</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </label>
        <div className="filter-actions">
          <button type="submit" className="btn btn-primary">Buscar</button>
          <button type="button" className="btn" onClick={handleClear}>Limpar</button>
        </div>
      </form>

      {loading && <Loading label="Carregando personagens..." />}
      {!loading && error && <ErrorState message={error} onRetry={() => setReloadKey((k) => k + 1)} />}
      {!loading && !error && results.length === 0 && (
        <EmptyState message="Nenhum personagem encontrado para os filtros informados." />
      )}
      {!loading && !error && results.length > 0 && (
        <>
          <div className="grid">
            {results.map((c) => <CharacterCard key={c.id} character={c} />)}
          </div>
          <Pagination page={page} pages={data.info.pages} count={data.info.count} onChange={goTo} />
        </>
      )}
    </section>
  );
}
