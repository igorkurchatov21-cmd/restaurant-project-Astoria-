import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/menu')
      .then(res => {
        setMenu(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '50px', textAlign: 'center' }}>Загрузка меню...</div>;
  if (error) return <div style={{ padding: '50px', textAlign: 'center', color: 'red' }}>Ошибка: Сервер Python (run.py) не запущен!</div>;

  const filtered = menu.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'Все' || d.category === category)
  );

  const uniqueCategories = [...new Set(menu.map(d => d.category).filter(Boolean))];
  const categories = ['Все', ...uniqueCategories];

  return (
    <div style={{ padding: '40px 60px' }}>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <input
          placeholder="Поиск..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', width: '300px', fontSize: '16px' }}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '16px', cursor: 'pointer' }}
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
        {filtered.map(d => (
          <div key={d.id} style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <img
              src={d.image_url}
              alt={d.name}
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1498837167922-41c7ad0023c4?w=500'; }}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{d.name}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{d.price} ₽</span>
                <button
                  onClick={() => addToCart(d)}
                  style={{ backgroundColor: '#000', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'background 0.2s' }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#333'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#000'}
                >
                  В корзину
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}