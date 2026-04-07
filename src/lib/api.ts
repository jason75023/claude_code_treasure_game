export interface AuthResponse {
  token: string;
  username: string;
}

export interface ScoreEntry {
  id: number;
  score: number;
  outcome: string;
  saved_at: string;
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? 'Request failed');
  return data as T;
}

export function signup(username: string, password: string): Promise<AuthResponse> {
  return request('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
}

export function signin(username: string, password: string): Promise<AuthResponse> {
  return request('/api/auth/signin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
}

export function saveScore(score: number, outcome: string, token: string): Promise<void> {
  return request('/api/scores', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ score, outcome }),
  });
}

export function getMyScores(token: string): Promise<{ scores: ScoreEntry[] }> {
  return request('/api/scores/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
}
