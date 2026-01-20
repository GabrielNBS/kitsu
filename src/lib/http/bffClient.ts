// This is the fetcher used by React Components (via TanStack Query usually)
// It talks to our own /api endpoints (BFF), not external providers.

export async function bffFetch<T>(endpoint: string): Promise<T> {
  const res = await fetch(endpoint);
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.message || `BFF Error: ${res.status}`);
  }
  return res.json();
}
