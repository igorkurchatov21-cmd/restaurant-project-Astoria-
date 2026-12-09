import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Получаем ID клиента и его имя из localStorage (они сохраняются при входе)
  const clientId = localStorage.getItem('client_id');
  const userName = localStorage.getItem('userName');

  useEffect(() => {
    if (!clientId) {
      setLoading(false);
      return;
    }

    axios.get(`http://127.0.0.1:5000/api/orders/my-orders/${clientId}`)
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [clientId]);

  // Красивое отображение статуса
  const getStatusBadge = (status) => {
    const styles = { padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' };
    switch (status) {
      case 'paid': return <span style={{ ...styles, backgroundColor: '#e8f5e9', color: '#2e7d32' }}>Оплачен</span>;
      case 'new': return <span style={{ ...styles, backgroundColor: '#e3f2fd', color: '#1565c0' }}>Новый</span>;
      case 'in_progress': return <span style={{ ...styles, backgroundColor: '#fff3e0', color: '#e65100' }}>Готовится</span>;
      case 'cancelled': return <span style={{ ...styles, backgroundColor: '#ffebee', color: '#c62828' }}>Отменен</span>;
      default: return <span style={styles}>{status}</span>;
    }
  };

  // Если пользователь не вошел
  if (!clientId) {
    return (
      <div style={{ padding: '60px 40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>История заказов</h2>
        <p style={{ color: '#666', marginBottom: '30px' }}>Чтобы увидеть свои заказы, пожалуйста, войдите в аккаунт.</p>
        <Link to="/login" style={{ padding: '12px 30px', backgroundColor: '#000', color: '#fff', textDecoration: 'none', borderRadius: '8px' }}>
          Войти в аккаунт
        </Link>
      </div>
    );
  }

  if (loading) return <div style={{ padding: '40px' }}>Загрузка заказов...</div>;

  return (
    <div style={{ padding: '40px 60px', maxWidth: '900px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '10px', fontWeight: 'normal' }}>Мои заказы</h1>
      <p style={{ color: '#666', marginBottom: '40px' }}>Здравствуйте, {userName}</p>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', backgroundColor: '#fafafa', borderRadius: '12px' }}>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>У вас пока нет заказов</p>
          <Link to="/" style={{ padding: '12px 30px', backgroundColor: '#000', color: '#fff', textDecoration: 'none', borderRadius: '8px' }}>
            Перейти в меню
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map(order => (
            <div key={order.order_id} style={{ border: '1px solid #eaeaea', borderRadius: '12px', padding: '25px', backgroundColor: '#fff' }}>

              {/* Шапка заказа */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eaeaea', paddingBottom: '15px', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>Заказ №{order.order_id}</h3>
                  <span style={{ color: '#888', fontSize: '14px' }}>{order.date}</span>
                </div>
                <div>{getStatusBadge(order.status)}</div>
              </div>

              {/* Состав заказа */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', color: '#333' }}>
                    <span>{item.name} <span style={{ color: '#888' }}>x{item.quantity}</span></span>
                    <span>{item.price * item.quantity} ₽</span>
                  </div>
                ))}
              </div>

              {/* Итого */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', paddingTop: '15px', borderTop: '1px solid #eaeaea', fontWeight: 'bold', fontSize: '18px' }}>
                <span>Итого:</span>
                <span>{order.total} ₽</span>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}