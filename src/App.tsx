import { useEffect, useState } from 'react';
import './App.css';
import UserForm from './components/userForm/UserForm';
import type { NewUser, User, UserFilter } from './types/User';
import UserList from './components/UserList/UserList';
import UserFilters from './components/UserFilters/UserFilters';
import UserStats from './components/UserStats/UserStats';
import ApiUsers from './components/ApiUsers/ApiUsers';
import ApiPostAxios from './components/ApiUsersAxios/ApiPostAxios';
import ProductSeacrh from './components/ProductSearch/ProductSearch';
import PlayerDashboard from './components/PlayerDashboard/PlayerDashboard';
import UseReducePractice from './components/UseReducePractice/UseReducePractice';
import CarShop from './components/CarShop/CarShop';
import LoginComponent from './components/Login/LoginComponent';
import authStore from './store/store';

function App() {
  const storedUsers = localStorage.getItem('users');
  const [users, setUsers] = useState<User[]>(
    storedUsers ? JSON.parse(storedUsers) : []
  );
  const [filter, setFilter] = useState<UserFilter>('all');
  const [emailExist, setEmailExist] = useState<boolean>(false);
  const login = authStore(state => state.login);
  const isAuthenticated = authStore(state => state.isAuthenticated);

  const addUser = (user: NewUser) => {
    const existEmail = users.some(userSaved => userSaved.email === user.email);
    if (existEmail) {
      setEmailExist(true);
      return false;
    } else {
      setUsers(users => [
        ...users,
        {
          id: Date.now(),
          name: user.name,
          email: user.email,
          activo: true
        }
      ]);
      setEmailExist(false);
      return true;
    }
  };

  const deleteUser = (id: number) => {
    setUsers(users => users.filter(user => user.id !== id));
  };

  const toggleUser = (id: number) => {
    setUsers(users =>
      users.map(user =>
        user.id === id ? { ...user, activo: !user.activo } : user
      )
    );
  };

  const filterByAll = () => {
    setFilter('all');
  };

  const filterByActive = () => {
    setFilter('active');
  };

  const filterByInactive = () => {
    setFilter('inactive');
  };

  const visibleUsers = users.filter(user => {
    if (filter === 'all') {
      return true;
    }
    if (filter === 'active') {
      return user.activo;
    }
    if (filter === 'inactive') {
      return !user.activo;
    }
  });

  const userActives = users.filter(user => user.activo).length;
  const userInactives = users.filter(user => !user.activo).length;

  const clearEmailError = () => {
    setEmailExist(false);
  };

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  return !isAuthenticated ? (
    <LoginComponent login={login} />
  ) : (
    <>
      <CarShop />
      <UseReducePractice />

      <section>
        <UserFilters
          filterByAll={filterByAll}
          filterByActive={filterByActive}
          filterByInactive={filterByInactive}
          filter={filter}
        />

        <div className='element-box'>
          <UserStats
            all={users.length}
            active={userActives}
            inactive={userInactives}
          />

          <UserForm
            onAddUser={addUser}
            existEmail={emailExist}
            clearEmailError={clearEmailError}
          />
        </div>

        <UserList
          users={visibleUsers}
          deleteUser={deleteUser}
          toggleUser={toggleUser}
        />

        <PlayerDashboard />
        <ProductSeacrh />
        <ApiUsers />
        <ApiPostAxios />
      </section>
    </>
  );
}

export default App;
