import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const [username, setUsername] = useState('');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      localStorage.setItem('user', username);
      router.push('/dashboard');
    }
  };

  return (
    <div style={styles.container}>
      <h1>Registro</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tu nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Entrar</button>
      </form>
    </div>
  );
}

const styles = {
  container: { textAlign: 'center', marginTop: '100px' },
  input: { padding: '10px', fontSize: '16px', marginBottom: '10px' },
  button: { padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }
};
