import { useState } from 'react';
import './UserForm.css';
import type { UserFormProps } from '../../types/User';

export default function UserForm({ onAddUser }: UserFormProps) {
  const [userName, setUserName] = useState<string>('');
  const [userEmail, setEmail] = useState<string>('');
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAddUser({ name: userName, email: userEmail });
    setUserName('');
    setEmail('');
  };
  return (
    <form className='user-form' onSubmit={handleSubmit}>
      <input
        type='text'
        value={userName}
        onChange={event => setUserName(event.target.value)}
        placeholder='Nombre del usuario'
      />
      <input
        type='email'
        value={userEmail}
        onChange={event => setEmail(event.target.value)}
        placeholder='Correo electrónico'
      />
      <button type='submit'>Enviar</button>
    </form>
  );
}
