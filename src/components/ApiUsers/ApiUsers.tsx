import { useEffect, useState } from 'react';
import type { ApiUser } from '../../types/UserApi';
import './ApiUsers.css';

export default function ApiUsers() {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }

        const usersJson: ApiUser[] = await response.json();
        setUsers(usersJson);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError('Ha ocurrido un error inesperado');
        }
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  return (
    <section className='api-users'>
      <h2 className='api-users__title'>Usuarios de la API</h2>

      {loading ? (
        <p className='api-users__loading'>Cargando usuarios...</p>
      ) : error ? (
        <p className='api-users__error'>{error}</p>
      ) : users.length > 0 ? (
        <ul className='api-users__list'>
          {users.map(user => (
            <li className='api-users__item' key={user.id}>
              <div>
                <h3 className='api-users__name'>{user.name}</h3>
                <p className='api-users__email'>{user.email}</p>
                <p className='api-users__phone'>{user.phone}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className='api-users__empty'>No hay usuarios disponibles.</p>
      )}
    </section>
  );
}
