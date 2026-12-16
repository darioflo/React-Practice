import type { UserFiltersProps } from '../../types/User';
import './UserFilters.css';

export default function UserFilters({
  filterByAll,
  filterByActive,
  filterByInactive,
  filter
}: UserFiltersProps) {
  return (
    <div className='user-filters'>
      <button
        className={
          filter === 'all'
            ? 'user-filters__button active'
            : 'user-filters__button'
        }
        onClick={() => filterByAll()}
      >
        Todos
      </button>
      <button
        className={
          filter === 'active'
            ? 'user-filters__button active'
            : 'user-filters__button'
        }
        onClick={() => filterByActive()}
      >
        Activos
      </button>
      <button
        className={
          filter === 'inactive'
            ? 'user-filters__button active'
            : 'user-filters__button'
        }
        onClick={() => filterByInactive()}
      >
        Inactivos
      </button>
    </div>
  );
}
