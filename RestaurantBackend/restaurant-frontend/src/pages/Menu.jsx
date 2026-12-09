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

  // Загрузка блюд с сервера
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
  if (error) return <div style={{ padding: '50px', textAlign: 'center', color: 'red' }}>Ошибка: Сервер Python не запущен!</div>;

  // ФИЛЬТРАЦИЯ: Оставляем блюда, где совпадает категория И поиск
  const filteredDishes = menu.filter(dish => {
    const matchCategory = category === 'Все' || dish.category === category;
    const matchSearch = dish.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Собираем список категорий из базы (Закуски, Напитки и т.д.)
  const categories = ['Все', ...new Set(menu.map(d => d.category).filter(Boolean))];

  return (
    <div style={{ display: 'flex', gap: '30px', padding: '40px', maxWidth: '1400px', margin: '0 auto', alignItems: 'flex-start' }}>

      {/* ЛЕВОЕ МЕНЮ (КАТЕГОРИИ) */}
      <aside style={{
        width: '220px',
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
        position: 'sticky',
        top: '40px'
      }}>
        <h2 style={{ fontSize: '18px', marginBottom: '20px', color: '#1e293b' }}>Категории</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)} // <--- ВОТ ЗДЕСЬ МЕНЯЕТСЯ КАТЕГОРИЯ
              style={{
                textAlign: 'left',
                padding: '12px 15px',
                borderRadius: '8px',
                fontSize: '15px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: category === c ? '#000' : 'transparent',
                color: category === c ? '#fff' : '#64748b',
                fontWeight: category === c ? 'bold' : 'normal',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </aside>

      {/* ПРАВАЯ ЧАСТЬ (БЛЮДА) */}
      <main style={{ flex: 1 }}>

        {/* Поиск */}
        <div style={{ marginBottom: '30px' }}>
          <input
            placeholder="Поиск блюда..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: '14px 20px',
              borderRadius: '10px',
              border: '1px solid #ccc',
              width: '100%',
              maxWidth: '350px',
              fontSize: '16px',
              outline: 'none'
            }}
          />
        </div>

        {/* Заголовок текущей категории */}
        <h1 style={{ fontSize: '26px', marginBottom: '20px', color: '#1e293b', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
          {category === 'Все' ? 'Все блюда' : category}
        </h1>

        {/* Сетка блюд */}
        {filteredDishes.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
            {filteredDishes.map(d => (
              <div key={d.id} style={{ backgroundColor: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>

                <img
                  src={d.image_url}
                  alt={d.name}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1498837167922-41c7ad0023c4?w=500'; }}
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                />

                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#1e293b' }}>{d.name}</h3>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '13px', lineHeight: '1.4' }}>{d.description || 'Вкусное блюдо'}</p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                    <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a' }}>{d.price} ₽</span>
                    <button
                      onClick={() => addToCart(d)}
                      style={{
                        backgroundColor: '#000', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
                      }}
                    >
                      В корзину
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', marginTop: '50px', color: '#888', padding: '40px', backgroundColor: 'white', borderRadius: '12px' }}>
            <h2>В категории "{category}" пока нет блюд 😔</h2>
            <p>Попробуйте выбрать другую категорию или изменить запрос поиска.</p>
          </div>
        )}
      </main>
    </div>
  );
}