import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post('http://127.0.0.1:5000/api/auth/login', { login, password })
      .then(res => {
        localStorage.setItem('role', res.data.role);
        localStorage.setItem('userName', res.data.user);
        if(res.data.client_id) localStorage.setItem('client_id', res.data.client_id);

        if (res.data.role === 'admin') navigate('/admin');
        else if (res.data.role === 'manager') navigate('/manager');
        else navigate('/orders');

        window.location.reload(); // Чтобы меню обновилось
      })
      .catch(() => setError('Неверный логин или пароль'));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', backgroundColor: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Вход в систему</h2>
      {error && <p style={{ color: 'red', textAlign: 'center', backgroundColor: '#ffeeee', padding: '10px', borderRadius: '5px' }}>{error}</p>}

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text" placeholder="Логин или Email"
          value={login} onChange={e => setLogin(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <input
          type="password" placeholder="Пароль"
          value={password} onChange={e => setPassword(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '15px', backgroundColor: '#000', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
          Войти
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
        Нет аккаунта? <Link to="/register" style={{ color: '#e74c3c', textDecoration: 'none', fontWeight: 'bold' }}>Зарегистрироваться</Link>
      </p>
    </div>
  );
}