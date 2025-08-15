const API_URL = 'http://localhost:8080/auth';



export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const text = await response.text();
  if (!response.ok || text === 'Invalid credentials!') throw new Error(text);
  localStorage.setItem('token', text);
  return text;
};