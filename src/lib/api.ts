// API URL for client-side calls (browser)
export function getApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL || '';
}

// API URL for server-side calls (SSR, API routes)
export function getServerApiUrl(): string {
  return process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
}

// Typed fetch wrapper
export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit & { next?: NextFetchRequestConfig },
  isServer = false
): Promise<T> {
  const baseUrl = isServer ? getServerApiUrl() : getApiUrl();
  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Helper type for Next.js fetch cache options
type NextFetchRequestConfig = {
  revalidate?: number | false;
  tags?: string[];
};

// Slug utilities
export function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function titleToSlug(title: string): string {
  return title.toLowerCase().replace(/\s+/g, '-');
}
