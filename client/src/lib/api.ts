const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:5174";

type RequestOptions = RequestInit & { json?: unknown };

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { json, headers, ...rest } = options;
  const finalHeaders = new Headers(headers);
  if (json !== undefined) {
    finalHeaders.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: finalHeaders,
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  });

  if (!response.ok) {
    const info = await response.json().catch(() => ({}));
    throw new Error(info.error ?? response.statusText);
  }

  return (await response.json()) as T;
}
