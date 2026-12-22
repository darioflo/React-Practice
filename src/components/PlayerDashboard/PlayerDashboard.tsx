import { useMemo, useState } from 'react';
import { Players, type Player } from '../../types/PlayerDashboard';
import './PlayerDashboard.css';

export default function PlayerDashboard() {
  const [name, setName] = useState<string>('');
  const [filterBy, setFilterBy] = useState<'team' | 'position' | ''>('');
  const [filterValue, setFilterValue] = useState<string>('');
  const [sortBy, setSortBy] = useState<'goals' | 'assists' | 'rating' | ''>('');
  const players: Player[] = Players;

  const searchPlayers = useMemo(() => {
    let copyPlayers = [...players];
    if (name.length) {
      copyPlayers = copyPlayers.filter(player =>
        player.name.trim().toLowerCase().includes(name.trim().toLowerCase())
      );
    }
    if (filterBy !== '' && filterValue !== '') {
      copyPlayers = copyPlayers.filter(
        player => player[filterBy] === filterValue
      );
    }

    if (sortBy !== '') {
      copyPlayers = copyPlayers.sort((a, b) => b[sortBy] - a[sortBy]);
    }
    return copyPlayers;
  }, [name, filterBy, filterValue, sortBy]);

  const statsPlayers = useMemo(() => {
    const totalPlayers: number = searchPlayers.length;
    const totalGoals: number = searchPlayers.reduce(
      (acumulador, jugador) => (acumulador += jugador.goals),
      0
    );
    const averageRating: number =
      searchPlayers.length === 0
        ? 0
        : Math.round(
            searchPlayers.reduce((acumulador, jugador) => {
              return (acumulador += jugador.rating);
            }, 0) / searchPlayers.length
          );
    let maxStriker: Player | undefined = searchPlayers[0];
    searchPlayers.forEach(player => {
      if (maxStriker && maxStriker.goals < player.goals) {
        maxStriker = player;
      }
    });
    return {
      totalPlayers,
      totalGoals,
      averageRating,
      maxStriker
    };
  }, [searchPlayers]);

  return (
    <section>
      <div className='search'>
        <label htmlFor=''>Buscar jugador</label>
        <input
          type='text'
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>
      <div className='filters'>
        <div className='filters__field'>
          <label htmlFor='filterBy'>Filtrar por</label>
          <select
            id='filterBy'
            name='filterBy'
            value={filterBy}
            onChange={e => {
              setFilterBy(e.target.value as 'team' | 'position' | '');
              setFilterValue('');
            }}
          >
            <option value=''>Sin filtro</option>
            <option value='team'>Equipo</option>
            <option value='position'>Posición</option>
          </select>
        </div>

        <div className='filters__field'>
          <label htmlFor='filterValue'>Seleccionar valor</label>
          <select
            id='filterValue'
            name='filterValue'
            value={filterValue}
            onChange={e => setFilterValue(e.target.value)}
            disabled={!filterBy}
          >
            <option value=''>Todos</option>

            {filterBy === 'team' && (
              <>
                <option value='Real Madrid'>Real Madrid</option>
                <option value='Barcelona'>Barcelona</option>
                <option value='Atlético de Madrid'>Atlético de Madrid</option>
                <option value='Bayern Munich'>Bayern Munich</option>
                <option value='Liverpool'>Liverpool</option>
                <option value='Manchester City'>Manchester City</option>
                <option value='Manchester United'>Manchester United</option>
                <option value='Chelsea'>Chelsea</option>
                <option value='Tottenham'>Tottenham</option>
                <option value='Arsenal'>Arsenal</option>
                <option value='Inter de Milán'>Inter de Milán</option>
              </>
            )}

            {filterBy === 'position' && (
              <>
                <option value='Delantero'>Delantero</option>
                <option value='Centrocampista'>Centrocampista</option>
                <option value='Defensa'>Defensa</option>
                <option value='Portero'>Portero</option>
              </>
            )}
          </select>
        </div>

        <div className='filters__field'>
          <label htmlFor='sortBy'>Ordenar por</label>
          <select
            id='sortBy'
            name='sortBy'
            value={sortBy}
            onChange={e =>
              setSortBy(e.target.value as 'goals' | 'assists' | 'rating' | '')
            }
          >
            <option value=''>Sin orden</option>
            <option value='goals'>Goles</option>
            <option value='assists'>Asistencias</option>
            <option value='rating'>Calificación</option>
          </select>
        </div>
      </div>
      <div className='list'>
        {searchPlayers.length === 0 ? (
          <div>
            <p>No hay jugadores en la tabla</p>
          </div>
        ) : (
          searchPlayers.map(player => (
            <li key={player.id}>
              <h3>{player.name}</h3>
              <h4>{player.team}</h4>
              <h4>{player.position}</h4>
              <h4>{player.minutesPlayed}</h4>
              <h4>{player.goals}</h4>
              <h4>{player.assists}</h4>
              <h4>{player.rating}</h4>
            </li>
          ))
        )}
      </div>

      <div className='statistics'>
        <h2 className='statistics__title'>Estadísticas generales</h2>

        <div className='statistics__grid'>
          <article className='stat-card'>
            <span className='stat-card__label'>Jugadores</span>
            <strong className='stat-card__value'>
              {statsPlayers.totalPlayers}
            </strong>
            <span className='stat-card__description'>
              Jugadores encontrados
            </span>
          </article>

          <article className='stat-card'>
            <span className='stat-card__label'>Goles totales</span>
            <strong className='stat-card__value'>
              {statsPlayers.totalGoals}
            </strong>
            <span className='stat-card__description'>Goles acumulados</span>
          </article>

          <article className='stat-card'>
            <span className='stat-card__label'>Rating promedio</span>
            <strong className='stat-card__value'>
              {statsPlayers.averageRating}
            </strong>
            <span className='stat-card__description'>Calificación media</span>
          </article>

          <article className='stat-card stat-card--top-player'>
            <span className='stat-card__label'>Máximo goleador</span>
            <strong className='stat-card__value'>
              {statsPlayers.maxStriker?.name ?? 'No existe máximo goleador'}
            </strong>
            <span className='stat-card__description'>Jugador destacado</span>
          </article>
        </div>
      </div>
    </section>
  );
}
