// Servico de acesso a Rick and Morty API (https://rickandmortyapi.com/documentation)
// Todas as consultas sao feitas em tempo de execucao, diretamente pelo frontend.

export const API_BASE = 'https://rickandmortyapi.com/api';

/**
 * Busca uma pagina de um recurso (character ou episode) aplicando filtros.
 * Retorna { info, results }. Quando a API responde 404 (nenhum resultado
 * para o filtro), devolve uma lista vazia em vez de lancar erro.
 */
async function fetchPage(resource, { page = 1, filters = {} } = {}, signal) {
  const params = new URLSearchParams({ page: String(page) });
  Object.entries(filters).forEach(([key, value]) => {
    const text = String(value ?? '').trim();
    if (text) params.set(key, text);
  });

  let response;
  try {
    response = await fetch(`${API_BASE}/${resource}?${params.toString()}`, { signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('Não foi possível se comunicar com a API. Verifique sua conexão com a internet.');
  }

  if (response.status === 404) {
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
  }
  if (!response.ok) {
    throw new Error(`A API retornou um erro (HTTP ${response.status}). Tente novamente.`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error('Resposta inválida recebida da API.');
  }
}

export const fetchCharacters = (query, signal) => fetchPage('character', query, signal);
export const fetchEpisodes = (query, signal) => fetchPage('episode', query, signal);
