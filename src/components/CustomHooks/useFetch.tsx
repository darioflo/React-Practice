import axios from 'axios';
import { useEffect, useState } from 'react';

interface UseFetchProps {
  url: string;
}

export default function useFetch<T>({ url }: UseFetchProps) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function getData(controller: AbortController) {
    setLoading(true);
    try {
      const response = await axios.get<T>(url, { signal: controller.signal });
      if (!controller.signal.aborted) {
        setData(response.data);
      }
    } catch (error) {
      if (axios.isCancel(error)) {
        return;
      }
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Ocurrió un error en la petición');
      }
    } finally {
      if (controller.signal.aborted) {
        setData(null);
        return;
      }
      setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    setError(null);
    getData(controller);
    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}
