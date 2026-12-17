import { useEffect, useState } from 'react';
import type { ApiPost } from '../../types/ApiPost';
import './ApiPostAxios.css';
import api from '../../api/axiosConfig';

export default function ApiPostAxios() {
  const [posts, setPosts] = useState<ApiPost[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get<ApiPost[]>('/posts');

        setPosts(response.data);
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
    <section className='api-posts'>
      <header className='api-posts__header'>
        <h2 className='api-posts__title'>Publicaciones</h2>
        <span className='api-posts__count'>{posts.length} posts</span>
      </header>

      {loading ? (
        <p className='api-posts__loading'>Cargando publicaciones...</p>
      ) : error ? (
        <p className='api-posts__error'>{error}</p>
      ) : posts.length > 0 ? (
        <ul className='api-posts__list'>
          {posts.map(post => (
            <li className='api-posts__item' key={post.id}>
              <div className='api-posts__meta'>
                PUBLICACIÓN #{post.id} · USUARIO #{post.userId}
              </div>
              <h3 className='api-posts__post-title'>{post.title}</h3>
              <p className='api-posts__body'>{post.body}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className='api-posts__empty'>No hay publicaciones disponibles.</p>
      )}
    </section>
  );
}
