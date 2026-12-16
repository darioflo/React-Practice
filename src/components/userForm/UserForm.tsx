import { useState } from 'react';
import './UserForm.css';
import type { UserFormProps } from '../../types/User';

export default function UserForm({
  onAddUser,
  existEmail,
  clearEmailError
}: UserFormProps) {
  const [userName, setUserName] = useState<string>('');
  const [userEmail, setEmail] = useState<string>('');
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = onAddUser({ name: userName, email: userEmail });
    if (result) {
      setUserName('');
      setEmail('');
    }
  };
  return (
    <form className='user-form' onSubmit={handleSubmit}>
      <input
        type='text'
        value={userName}
        onChange={event => setUserName(event.target.value)}
        placeholder='Nombre del usuario'
        required
      />
      <input
        type='email'
        value={userEmail}
        onChange={event => {
          setEmail(event.target.value);
          clearEmailError();
        }}
        placeholder='Correo electrónico'
        required
      />
      {existEmail ? <span>Ya existe una cuenta con ese email</span> : null}
      <button type='submit'>Enviar</button>
    </form>
  );
}
