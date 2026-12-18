const STATUS = {
  Alive: { label: 'Vivo', cls: 'alive' },
  Dead: { label: 'Morto', cls: 'dead' },
  unknown: { label: 'Desconhecido', cls: 'unknown' },
};
const GENDER = {
  Female: 'Feminino',
  Male: 'Masculino',
  Genderless: 'Sem gênero',
  unknown: 'Desconhecido',
};

export default function CharacterCard({ character }) {
  const status = STATUS[character.status] ?? STATUS.unknown;
  const originName = character.origin?.name || 'Desconhecida';
  const locationName = character.location?.name || 'Desconhecida';

  return (
    <article className="card character-card">
      <img src={character.image} alt={`Foto de ${character.name}`} loading="lazy" width="300" height="300" />
      <div className="card-body">
        <h3>{character.name}</h3>
        <p className={`badge badge-${status.cls}`}>
          <span className="dot" aria-hidden="true" /> {status.label}
        </p>
        <dl>
          <div><dt>Espécie</dt><dd>{character.species || '—'}</dd></div>
          <div><dt>Gênero</dt><dd>{GENDER[character.gender] ?? character.gender ?? '—'}</dd></div>
          <div><dt>Origem</dt><dd>{originName}</dd></div>
          <div><dt>Localização atual</dt><dd>{locationName}</dd></div>
        </dl>
      </div>
    </article>
  );
}
