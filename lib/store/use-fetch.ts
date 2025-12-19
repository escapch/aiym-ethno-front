import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export interface FetchError {
  status: number;
}

interface DictionaryOptions<T> {
  valueKey: keyof T | string;
  labelKey: keyof T | string;
  fallbackLabel?: string;
  type?: string;
}

export interface FetchResponseBody<D = any> {
  status: number;
  offset: number;
  total: number;
  data: D;
  errors?: {
    message?: string;
  };
  result?: string;
}

export default function useFetch<T = FetchResponseBody>(
  url: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'OPTIONS',
  options?: {
    headers?: HeadersInit;
    body?: FormData | Record<string, any> | null | undefined;
    returnResponse?: boolean;
  },
) {
  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<FetchError | null>(null);
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    if (!!url) {
      handleFetching(url);
    }
  }, [url, options?.body]);

  const handleFetching = (fetchUrl = url, fetchBody = options?.body) => {
    setLoading(true);
    return fetch(fetchUrl, {
      headers: {
        ...options?.headers,
      },
      method,
      body:
        fetchBody instanceof FormData ? fetchBody : JSON.stringify(fetchBody),
    })
      .then(async (res) => {
        if (!res.ok) {
          const error: FetchError = {
            status: res.status,
          };
          throw new Error(JSON.stringify(error));
        }

        return options?.returnResponse === true ? res : res.json();
      })
      .then((res) => {
        setData(res);
        return res;
      })
      .catch((e: Error) => {
        let error: FetchError | null = null;

        try {
          error = JSON.parse(e?.message);
        } catch (e: any) {
          return e;
        }
        setError(error);

        if (error?.status === 401) {
          router.push('/login');
        }

        if (error?.status === 404) {
          return;
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const clearData = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };
  return { data, loading, error, update: handleFetching, clearData };
}
