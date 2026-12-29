import './Login.css';
import authStore from '../../store/store';
import useForm from '../CustomHooks/useForm';

export default function LoginComponent() {
  const login = authStore(state => state.login);
  const { values, updateField, resetForm } = useForm({
    email: '',
    password: ''
  });

  const handleForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login(values.email, values.password);
    resetForm();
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
              onChange={e => updateField('email', e.target.value)}
              value={values.email}
            />
          </div>

          <div className='login-form__field'>
            <label htmlFor='password'>Contraseña</label>
            <input
              id='password'
              type='password'
              placeholder='Introduce tu contraseña'
              onChange={e => updateField('password', e.target.value)}
              value={values.password}
            />
          </div>

          {/* Aquí puedes mostrar el mensaje de error */}

          <button type='submit' className='login-button'>
            Iniciar sesión
            <span>→</span>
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
