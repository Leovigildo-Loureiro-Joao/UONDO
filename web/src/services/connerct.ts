const API_URL =
  import.meta.env.VITE_API_URL;

export async function apiWithOutAuth<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,

      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },

      credentials: 'include',
    },
  );

  if (!response.ok) {
    throw new Error(
      `HTTP Error: ${response.status}`,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export async function apiWithAuth<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {

  const token = getAccessToken();

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,

      credentials: 'include',

      headers: {
        'Content-Type': 'application/json',

        ...(token && {
          Authorization:
            `Bearer ${token}`,
        }),

        ...options?.headers,
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}`,
    );
  }

  return response.json();
}