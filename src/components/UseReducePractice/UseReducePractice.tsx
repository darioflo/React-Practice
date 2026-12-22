import { useReducer, useState } from 'react';
import './UseReducePractice.css';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

const initialStateTask: Task[] = [
  { id: 1, title: 'Estudiar useReducer', completed: true },
  { id: 2, title: 'Practicar React', completed: false },
  { id: 3, title: 'Repasar TypeScript', completed: false }
];

export default function UseReducePractice() {
  const [newTask, setNewTask] = useState<string>('');
  const [contador, dispatch] = useReducer(reducer, 0);
  type Action =
    | { type: 'INCREMENT' }
    | { type: 'DECREMENT' }
    | { type: 'RESET' };

  function reducer(state: number, action: Action) {
    switch (action.type) {
      case 'INCREMENT':
        return state + 1;

      case 'DECREMENT':
        return state - 1;

      case 'RESET':
        return 0;

      default:
        return state;
    }
  }
  // Reducer de tareas

  const [tasks, dispatchTasks] = useReducer(taskReducer, initialStateTask);

  type TaskAction =
    | { type: 'ADD_TASK'; title: string }
    | { type: 'TOGGLE_TASK'; id: number }
    | { type: 'DELETE_TASK'; id: number };

  function taskReducer(state: Task[], action: TaskAction): Task[] {
    switch (action.type) {
      case 'ADD_TASK':
        const newTask: Task = {
          id: Date.now(),
          title: action.title,
          completed: false
        };
        return [...state, newTask];
      case 'DELETE_TASK':
        return state.filter(task => task.id !== action.id);
      case 'TOGGLE_TASK':
        return state.map(task =>
          task.id === action.id ? { ...task, completed: !task.completed } : task
        );
      default:
        break;
    }
    return state;
  }

  return (
    <main className='hooks-practice'>
      {/* TU CONTADOR ORIGINAL, SIN CAMBIOS */}
      <section className='counter'>
        <div className='counter__header'>
          <span className='counter__tag'>REACT HOOKS</span>
          <h2>Contador con useReducer</h2>
          <p>Gestiona el estado mediante acciones.</p>
        </div>

        <div className='counter__display'>
          <span className='counter__label'>Valor actual</span>
          <strong className='counter__value'>{contador}</strong>
        </div>

        <div className='counter__actions'>
          <button
            className='counter__button counter__button--decrement'
            type='button'
            onClick={() => dispatch({ type: 'DECREMENT' })}
          >
            − Decrementar
          </button>

          <button
            className='counter__button counter__button--reset'
            type='button'
            onClick={() => dispatch({ type: 'RESET' })}
          >
            Reiniciar
          </button>

          <button
            className='counter__button counter__button--increment'
            type='button'
            onClick={() => dispatch({ type: 'INCREMENT' })}
          >
            + Incrementar
          </button>
        </div>
      </section>
      <section className='task-manager'>
        <header className='task-manager__header'>
          <div>
            <span className='counter__tag'>REACT HOOKS</span>
            <h2>Gestor de tareas</h2>
            <p>Administra tus actividades con useReducer.</p>
          </div>

          <div className='task-manager__icon'>✓</div>
        </header>
        <div className='task-stats'>
          <article className='task-stats__card'>
            <span>Total de tareas</span>
            <strong>{tasks.length}</strong>
          </article>

          <article className='task-stats__card task-stats__card--completed'>
            <span>Completadas</span>
            <strong>{tasks.filter(task => task.completed).length}</strong>
          </article>
          <article className='task-stats__card task-stats__card--pending'>
            <span>Pendientes</span>
            <strong>{tasks.filter(task => !task.completed).length}</strong>
          </article>
        </div>
        <form
          className='task-form'
          onSubmit={e => {
            e.preventDefault();
            dispatchTasks({ type: 'ADD_TASK', title: newTask });
            setNewTask('');
          }}
        >
          <input
            type='text'
            placeholder='¿Qué tarea quieres agregar?'
            className='task-form__input'
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
          />

          <button type='submit' className='task-form__button'>
            + Agregar tarea
          </button>
        </form>

        <div className='task-list'>
          <div className='task-list__header'>
            <h3>Mis tareas</h3>
            <span>{tasks.length} actividades</span>
          </div>

          <div className='task-list__items'>
            {tasks.map(task => (
              <article
                className={`task-item ${task.completed ? 'task-item--completed' : ''}`}
                key={task.id}
              >
                <div className='task-item__info'>
                  <button
                    type='button'
                    className={`task-item__check ${task.completed ? 'task-item__check--active' : ''}`}
                    aria-label='Cambiar estado de tarea'
                    onClick={() =>
                      dispatchTasks({ type: 'TOGGLE_TASK', id: task.id })
                    }
                  >
                    {task.completed ? '✓' : ''}
                  </button>

                  <span className='task-item__title'>{task.title}</span>
                </div>

                <div className='task-item__actions'>
                  <span
                    className={`task-item__status ${task.completed ? 'task-item__status--completed' : 'task-item__status--pending'}`}
                  >
                    {task.completed ? 'Completada' : 'Pendiente'}
                  </span>

                  <button
                    type='button'
                    className='task-item__delete'
                    aria-label='Eliminar tarea'
                    onClick={() =>
                      dispatchTasks({ type: 'DELETE_TASK', id: task.id })
                    }
                  >
                    ×
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
