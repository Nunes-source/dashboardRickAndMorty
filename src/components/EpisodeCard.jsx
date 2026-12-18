// O codigo do episodio segue o formato SxxExx (ex.: S01E01).
export function parseEpisodeCode(code = '') {
  const match = /^S(\d+)E(\d+)$/i.exec(code);
  if (!match) return { season: null, episode: null };
  return { season: Number(match[1]), episode: Number(match[2]) };
}

export default function EpisodeCard({ episode }) {
  const { season, episode: number } = parseEpisodeCode(episode.episode);
  return (
    <article className="card episode-card">
      <div className="episode-code">{episode.episode}</div>
      <div className="card-body">
        <h3>{episode.name}</h3>
        <dl>
          <div><dt>Temporada</dt><dd>{season ?? '—'}</dd></div>
          <div><dt>Episódio</dt><dd>{number ?? '—'}</dd></div>
          <div><dt>Data de exibição</dt><dd>{episode.air_date || '—'}</dd></div>
          <div><dt>Personagens</dt><dd>{episode.characters?.length ?? 0}</dd></div>
        </dl>
      </div>
    </article>
  );
}
