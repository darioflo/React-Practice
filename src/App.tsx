import { useState } from 'react';
import './App.css';
import UserForm from './components/userForm/UserForm';
import type { NewUser, User } from './types/User';
import UserList from './components/UserList/UserList';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const addUser = (user: NewUser) => {
    setUsers(users => [
      ...users,
      {
        id: Date.now(),
        name: user.name,
        email: user.email,
        activo: true
      }
    ]);
  };

  const deleteUser = (id: number) => {
    setUsers(users => users.filter(user => user.id !== id));
  };

  const toggleUser = (id: number) => {
    setUsers(
      users.map(user =>
        user.id === id ? { ...user, activo: !user.activo } : user
      )
    );
  };

  const filterByAll = () => {};

  const filterByActive = () => {};

  const filterByInactive = () => {};

  return (
    <section>
      <UserForm onAddUser={addUser}></UserForm>
      <UserList users={users} deleteUser={deleteUser} toggleUser={toggleUser} />
    </section>
  );
}

export default App;
