import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Layout({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();

  // Считаем количество товаров для бейджика на корзине
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Проверяем, вошел ли пользователь (при каждом переходе по страницам)
  useEffect(() => {
    const role = localStorage.getItem('role');
    const name = localStorage.getItem('userName');
    if (role && name) {
      setUser({ role, name });
    } else {
      setUser(null);
    }
  }, [location.pathname]);

  // Выход из аккаунта
  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/');
    window.location.reload();
  };

  // Стили для ссылок в меню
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

        {/* НАВИГАЦИЯ (Теперь доступна всегда) */}
        <nav style={{ flex: 1, padding: '0 15px' }}>
          <Link to="/" style={linkStyle('/')}>Главная</Link>
          <Link to="/orders" style={linkStyle('/orders')}>История заказов</Link>
          <Link to="/reservations" style={linkStyle('/reservations')}>Бронирование</Link>

          <Link to="/cart" style={linkStyle('/cart')}>
            Корзина
            {cartCount > 0 && (
              <span style={{ backgroundColor: '#e74c3c', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', marginLeft: '10px', fontWeight: 'bold' }}>
                {cartCount}
              </span>
            )}
          </Link>
        </nav>

        {/* ПРОФИЛЬ / ВХОД (Нижняя часть) */}
        <div style={{ padding: '20px', borderTop: '1px solid #1e293b' }}>
          {user ? (
            <div>
              {/* Кликабельный профиль для Админа и Менеджера */}
              <div
                onClick={() => {
                  if (user.role === 'admin') navigate('/admin');
                  if (user.role === 'manager') navigate('/manager');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '15px',
                  padding: '10px',
                  borderRadius: '8px',
                  cursor: (user.role === 'admin' || user.role === 'manager') ? 'pointer' : 'default',
                  backgroundColor: (location.pathname === '/admin' || location.pathname === '/manager') ? '#1e293b' : 'transparent',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => { if (user.role === 'admin' || user.role === 'manager') e.currentTarget.style.backgroundColor = '#1e293b'; }}
                onMouseOut={(e) => { if (location.pathname !== '/admin' && location.pathname !== '/manager') e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <div style={{ width: '35px', height: '35px', borderRadius: '50%', backgroundColor: '#334155', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '14px', color: 'white' }}>
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 'bold', color: 'white' }}>{user.name}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                    {user.role === 'admin' ? 'Администратор' : user.role === 'manager' ? 'Менеджер' : 'Клиент'}
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                style={{ width: '100%', padding: '8px', backgroundColor: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', borderRadius: '5px', cursor: 'pointer', fontSize: '13px', transition: '0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 77, 77, 0.1)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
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