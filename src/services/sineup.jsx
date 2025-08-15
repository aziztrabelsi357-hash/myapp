const API_URL = 'http://localhost:8080/auth';

export const register = async (username, email, password) => {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(text || 'Registration failed');
  return text;
};

