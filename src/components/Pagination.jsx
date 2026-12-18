export default function Pagination({ page, pages, count, onChange, disabled }) {
  if (!pages) return null;
  return (
    <nav className="pagination" aria-label="Paginação">
      <button type="button" className="btn" onClick={() => onChange(1)} disabled={disabled || page <= 1}>
        « Primeira
      </button>
      <button type="button" className="btn" onClick={() => onChange(page - 1)} disabled={disabled || page <= 1}>
        ‹ Anterior
      </button>
      <span className="pagination-info">
        Página <strong>{page}</strong> de <strong>{pages}</strong>
        <small> ({count} resultados)</small>
      </span>
      <button type="button" className="btn" onClick={() => onChange(page + 1)} disabled={disabled || page >= pages}>
        Próxima ›
      </button>
      <button type="button" className="btn" onClick={() => onChange(pages)} disabled={disabled || page >= pages}>
        Última »
      </button>
    </nav>
  );
}
