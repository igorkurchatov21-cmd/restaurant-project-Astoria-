import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from 'axios';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const clientId = localStorage.getItem('client_id');
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (!clientId) {
      // Если не вошел, просто перекидываем на логин
      navigate('/login');
      return;
    }

    setIsSubmitting(true);

    axios.post('http://127.0.0.1:5000/api/orders/create', {
      client_id: clientId,
      items: cart
    })
    .then(() => {
      clearCart();
      navigate('/orders'); // Моментально перекидываем в историю
    })
    .catch(err => {
      console.error(err);
      setIsSubmitting(false);
    });
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: '40px 60px', maxWidth: '900px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '30px', fontWeight: 'normal' }}>Корзина</h1>
        <div style={{ textAlign: 'center', padding: '60px 0', backgroundColor: '#fafafa', borderRadius: '12px' }}>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>Ваша корзина пока пуста</p>
          <Link to="/" style={{ padding: '12px 30px', backgroundColor: '#000', color: '#fff', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
            Перейти в меню
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 60px', maxWidth: '900px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px', fontWeight: 'normal' }}>Корзина</h1>

      <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #eaeaea', overflow: 'hidden' }}>
        {cart.map((item, index) => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', padding: '20px', borderBottom: index !== cart.length - 1 ? '1px solid #eaeaea' : 'none' }}>
            <img src={item.image_url} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', marginRight: '20px' }} />

            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{item.name}</h3>
              <span style={{ color: '#888', fontSize: '14px' }}>{item.price} ₽ / шт.</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
                <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: '5px 15px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}>-</button>
                <span style={{ padding: '0 10px', fontWeight: 'bold' }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: '5px 15px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}>+</button>
              </div>

              <div style={{ width: '100px', textAlign: 'right', fontWeight: 'bold', fontSize: '18px' }}>
                {item.price * item.quantity} ₽
              </div>

              <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', fontSize: '20px', marginLeft: '10px' }} title="Удалить">
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px' }}>
        <div style={{ fontSize: '24px' }}>
          Итого: <strong>{totalAmount} ₽</strong>
        </div>
        <button
          onClick={handleCheckout}
          disabled={isSubmitting}
          style={{
            backgroundColor: isSubmitting ? '#666' : '#000',
            color: '#fff',
            border: 'none',
            padding: '15px 40px',
            borderRadius: '8px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          {isSubmitting ? 'Оформление...' : 'Оформить заказ'}
        </button>
      </div>
    </div>
  );
}