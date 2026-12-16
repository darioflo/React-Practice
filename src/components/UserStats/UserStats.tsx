import type { UserStatsProps } from '../../types/User';
import './UserStats.css';

export default function UserStats({ all, active, inactive }: UserStatsProps) {
  return (
    <section className='user-stats'>
      <div className='user-stats__card user-stats__card--all'>
        <h3>Todos</h3>
        <h2>{all}</h2>
      </div>

      <div className='user-stats__card user-stats__card--active'>
        <h3>Activos</h3>
        <h2>{active}</h2>
      </div>

      <div className='user-stats__card user-stats__card--inactive'>
        <h3>Inactivos</h3>
        <h2>{inactive}</h2>
      </div>
    </section>
  );
}
