import { useEffect, useState } from 'react';

/**
 * Hook generico: carrega uma pagina de um recurso da API sempre que
 * a pagina ou os filtros mudam, controlando loading, erro e cancelamento.
 */
export function usePaginatedResource(fetcher, page, filters, reloadKey) {
  const [state, setState] = useState({ loading: true, error: null, data: null });
  const filtersKey = JSON.stringify(filters);

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetcher({ page, filters: JSON.parse(filtersKey) }, controller.signal)
      .then((data) => setState({ loading: false, error: null, data }))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ loading: false, error: err.message, data: null });
      });

    return () => controller.abort();
  }, [fetcher, page, filtersKey, reloadKey]);

  return state;
}
