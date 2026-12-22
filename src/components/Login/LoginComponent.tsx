import { useState } from 'react';
import './Login.css';
interface LoginProps {
  login: (email: string, password: string) => void;
  logout: () => void;
}
export default function LoginComponent({ login, logout }: LoginProps) {
  const [password, setPassword] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  const handleForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login(email, password);
    setEmail('');
    setPassword('');
  };
  return (
    <main className='login-page'>
      <section className='login-card'>
        <header className='login-header'>
          <div className='login-logo'>
            <span>R</span>
          </div>
          <span className='login-tag'>REACT LOGIC LAB</span>
          <h1>Bienvenido</h1>
          <p>Inicia sesión para acceder a tu cuenta.</p>
        </header>

        <form className='login-form' onSubmit={handleForm}>
          <div className='login-form__field'>
            <label htmlFor='email'>Correo electrónico</label>
            <input
              id='email'
              type='email'
              placeholder='ejemplo@correo.com'
              onChange={e => setEmail(e.target.value)}
              value={email}
            />
          </div>

          <div className='login-form__field'>
            <label htmlFor='password'>Contraseña</label>
            <input
              id='password'
              type='password'
              placeholder='Introduce tu contraseña'
              onChange={e => setPassword(e.target.value)}
              value={password}
            />
          </div>

          {/* Aquí puedes mostrar el mensaje de error */}

          <button type='submit' className='login-button'>
            Iniciar sesión
            <span>→</span>
          </button>
          <button className='login-button' onClick={logout}>
            Cerrar sesión
          </button>
        </form>

        <footer className='login-footer'>
          <span>React Logic Lab</span>
          <span>Autenticación de prueba</span>
        </footer>
      </section>
    </main>
  );
}
