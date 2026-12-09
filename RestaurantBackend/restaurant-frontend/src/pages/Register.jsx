import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    axios.post('http://127.0.0.1:5000/api/auth/register', form)
      .then(() => {
        alert('Успешная регистрация! Теперь вы можете войти.');
        navigate('/login');
      })
      .catch(err => {
        setError(err.response?.data?.error || 'Ошибка при регистрации. Попробуйте другой email.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', backgroundColor: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Регистрация</h2>

      {error && <p style={{ color: 'red', textAlign: 'center', backgroundColor: '#ffeeee', padding: '10px', borderRadius: '5px', fontSize: '14px' }}>{error}</p>}

      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text" placeholder="Ваше ФИО" required
          onChange={e => setForm({...form, full_name: e.target.value})}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <input
          type="email" placeholder="Email" required
          onChange={e => setForm({...form, email: e.target.value})}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <input
          type="text" placeholder="Телефон"
          onChange={e => setForm({...form, phone: e.target.value})}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <input
          type="password" placeholder="Пароль" required
          onChange={e => setForm({...form, password: e.target.value})}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: '15px', backgroundColor: '#000', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
        >
          {loading ? 'Загрузка...' : 'Зарегистрироваться'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>
        Уже есть аккаунт? <Link to="/login" style={{ color: '#e74c3c', textDecoration: 'none' }}>Войти</Link>
      </p>
    </div>
  );
}