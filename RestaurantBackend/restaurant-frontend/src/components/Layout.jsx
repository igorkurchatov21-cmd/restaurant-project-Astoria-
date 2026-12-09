import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Layout({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const role = localStorage.getItem('role');
    const name = localStorage.getItem('userName');
    if (role && name) setUser({ role, name });
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/');
    window.location.reload();
  };

  const linkStyle = (path) => ({
    display: 'block',
    padding: '12px 16px',
    color: location.pathname === path ? '#ffffff' : '#a0a0a0',
    backgroundColor: location.pathname === path ? '#1e293b' : 'transparent',
    textDecoration: 'none',
    fontSize: '15px',
    borderRadius: '8px',
    marginBottom: '8px',
    transition: 'all 0.2s ease'
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>

      {/* ЛЕВАЯ ПАНЕЛЬ */}
      <aside style={{ width: '250px', backgroundColor: '#0f172a', color: 'white', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, bottom: 0, left: 0 }}>
        <div style={{ padding: '30px 20px', textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '24px', letterSpacing: '2px', fontWeight: 'bold' }}>АСТОРИЯ</h1>
        </div>

        <nav style={{ flex: 1, padding: '0 15px' }}>
          <Link to="/" style={linkStyle('/')}>Главная</Link>
          <Link to="/orders" style={linkStyle('/orders')}>История заказов</Link>
          <Link to="/reservations" style={linkStyle('/reservations')}>Бронирование</Link>

          {/* Кнопка Корзины со счетчиком */}
          <Link to="/cart" style={linkStyle('/cart')}>
            Корзина
            {cartCount > 0 && (
              <span style={{ backgroundColor: '#e74c3c', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', marginLeft: '10px', fontWeight: 'bold' }}>
                {cartCount}
              </span>
            )}
          </Link>
        </nav>

        {/* ПРОФИЛЬ / ВХОД */}
        <div style={{ padding: '20px', borderTop: '1px solid #1e293b' }}>
          {user ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <div style={{ width: '35px', height: '35px', borderRadius: '50%', backgroundColor: '#334155', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '14px' }}>
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 'bold' }}>{user.name}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                    {user.role === 'admin' ? 'Администратор' : user.role === 'manager' ? 'Менеджер' : 'Клиент'}
                  </div>
                </div>
              </div>

              {user.role === 'admin' && (
                <Link to="/admin" style={{ display: 'block', textAlign: 'center', padding: '10px', backgroundColor: '#2c3e50', color: 'white', textDecoration: 'none', borderRadius: '5px', marginBottom: '10px', fontSize: '13px' }}>
                  Админ-панель
                </Link>
              )}
              {user.role === 'manager' && (
                <Link to="/manager" style={{ display: 'block', textAlign: 'center', padding: '10px', backgroundColor: '#3498db', color: 'white', textDecoration: 'none', borderRadius: '5px', marginBottom: '10px', fontSize: '13px' }}>
                  Кабинет менеджера
                </Link>
              )}

              <button onClick={handleLogout} style={{ width: '100%', padding: '8px', backgroundColor: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', borderRadius: '5px', cursor: 'pointer', fontSize: '13px' }}>
                Выйти
              </button>
            </div>
          ) : (
            <div>
              <Link to="/login" style={{ display: 'block', textAlign: 'center', padding: '10px', backgroundColor: '#ffffff', color: '#000000', textDecoration: 'none', borderRadius: '5px', marginBottom: '10px', fontWeight: 'bold', fontSize: '14px' }}>
                Войти
              </Link>
              <Link to="/register" style={{ display: 'block', textAlign: 'center', padding: '8px', color: '#a0a0a0', textDecoration: 'none', fontSize: '13px' }}>
                Регистрация
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* ПРАВАЯ ЧАСТЬ (КОНТЕНТ) */}
      <main style={{ flex: 1, marginLeft: '250px', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  );
}