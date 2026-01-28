import { useEffect, useState } from 'react';

type User = {
  id: string;
  email: string;
};

function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function login() {
    const res = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password'
      })
    });

    const data = await res.json();
    setToken(data.token);
  }

  async function fetchProfile() {
    if (!token) return;

    const res = await fetch('http://localhost:3000/profile', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) {
      setError('Failed to fetch profile');
      return;
    }

    const data = await res.json();
    setUser(data);
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <h1>Auth Debug App</h1>

      {!token && (
        <button onClick={login}>
          Login
        </button>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {user && (
        <div>
          <p>ID: {user.id}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default App;

