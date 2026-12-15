import type { UserListProps } from '../../types/User';
import './UserList.css';

export default function UserList({
  users,
  deleteUser,
  toggleUser
}: UserListProps) {
  return (
    <div className='user-list'>
      <h2 className='user-list__title'>Usuarios registrados</h2>

      {users.length === 0 ? (
        <p className='user-list__empty'>Todavía no hay usuarios registrados.</p>
      ) : (
        <ol className='user-list__items'>
          {users.map(user => (
            <li className='user-list__item' key={user.id}>
              <div className='user-list__avatar'>
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div className='user-list__info'>
                <span className='user-list__name'>{user.name}</span>
                <span className='user-list__email'>{user.email}</span>
              </div>

              <span className='user-list__status'>
                {user.activo ? 'Activo' : 'Inactivo'}
              </span>
              <button
                className='user-list__delete'
                onClick={() => deleteUser(user.id)}
              >
                Borrar
              </button>
              <button
                className={
                  user.activo ? 'user-list__delete' : 'user-list__toggle'
                }
                onClick={() => toggleUser(user.id)}
              >
                {user.activo ? 'Desactivar' : 'Activar'}
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
