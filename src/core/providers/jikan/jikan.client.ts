const JIKAN_API_URL = "https://api.jikan.moe/v4";

export async function jikanFetch<T>(endpoint: string, init?: RequestInit): Promise<T> {
  // Simple retry logic could be added here
  // For now, clean fetch
  
  const url = `${JIKAN_API_URL}${endpoint}`;
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Rate Limited by Jikan API");
    }
    throw new Error(`Jikan API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
