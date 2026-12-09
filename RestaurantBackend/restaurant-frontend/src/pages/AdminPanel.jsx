import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminPanel() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('dashboard');

  const userName = localStorage.getItem('userName') || 'Пользователь';
  const userRole = localStorage.getItem('role');
  const isAdmin = userRole === 'admin';

  // Данные
  const [stats, setStats] = useState({ revenue: 0, active_orders: 0, avg_check: 0, top_dishes: [], total_clients: 0, total_dishes: 0, total_staff: 0 });
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [clients, setClients] = useState([]);
  const [staff, setStaff] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [reservations, setReservations] = useState([]);

  // Модальное окно
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'staff' или 'supplier'
  const [formData, setFormData] = useState({ name: '', login: '', password: '', phone: '' });

  const API = 'http://127.0.0.1:5000/api/admin';

  useEffect(() => {
    if (userRole !== 'admin' && userRole !== 'manager') navigate('/login');
    loadData();
  }, [tab, navigate]);

  const loadData = () => {
    if (tab === 'dashboard') axios.get(`${API}/dashboard`).then(r => setStats(r.data));
    if (tab === 'orders') axios.get(`${API}/orders`).then(r => setOrders(r.data));
    if (tab === 'menu') axios.get(`${API}/menu`).then(r => setMenu(r.data));
    if (tab === 'reservations') axios.get(`${API}/reservations`).then(r => setReservations(r.data));

    if (isAdmin) {
      if (tab === 'clients') axios.get(`${API}/clients`).then(r => setClients(r.data));
      if (tab === 'staff') axios.get(`${API}/staff`).then(r => setStaff(r.data));
      if (tab === 'suppliers') axios.get(`${API}/suppliers`).then(r => setSuppliers(r.data));
      if (tab === 'ingredients') axios.get(`${API}/ingredients`).then(r => setIngredients(r.data));
    }
  };

  // --- ДЕЙСТВИЯ ---
  const handleStatusChange = (id, status) => axios.put(`${API}/orders/${id}/status`, { status }).then(loadData);
  const handleDeleteOrder = (id) => axios.delete(`${API}/orders/${id}`).then(loadData);
  const handleDeleteReservation = (id) => axios.delete(`${API}/reservations/${id}`).then(loadData);
  const handleDeleteDish = (id) => axios.delete(`${API}/menu/${id}`).then(loadData);
  const handleDeleteStaff = (id) => axios.delete(`${API}/staff/${id}`).then(loadData).catch(e => console.log(e));
  const handleDeleteSupplier = (id) => axios.delete(`${API}/suppliers/${id}`).then(loadData);
  const handlePriceChange = (id, price) => axios.put(`${API}/menu/${id}`, { price }).then(loadData);
  const handleStockUpdate = (id, newStock) => axios.put(`${API}/ingredients/${id}`, { stock: newStock }).then(loadData);

  // --- МОДАЛЬНОЕ ОКНО ---
  const openModal = (type) => {
    setModalType(type);
    setFormData({ name: '', login: '', password: '', phone: '' });
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'staff') {
      axios.post(`${API}/staff`, formData).then(() => { setIsModalOpen(false); loadData(); }).catch(() => alert("Ошибка: возможно, логин занят"));
    } else if (modalType === 'supplier') {
      axios.post(`${API}/suppliers`, formData).then(() => { setIsModalOpen(false); loadData(); });
    }
  };

  const menuItems = isAdmin ? [
    { id: 'dashboard', label: 'Сводка' }, { id: 'orders', label: 'Заказы' },
    { id: 'menu', label: 'Меню ресторана' }, { id: 'reservations', label: 'Бронирования' },
    { id: 'clients', label: 'База клиентов' }, { id: 'staff', label: 'Сотрудники' },
    { id: 'suppliers', label: 'Поставщики' }, { id: 'ingredients', label: 'Склады' }
  ] : [
    { id: 'dashboard', label: 'Сводка' }, { id: 'orders', label: 'Заказы' },
    { id: 'menu', label: 'Меню ресторана' }, { id: 'reservations', label: 'Бронирования' }
  ];

  const cardStyle = { padding: '20px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e2e8f0' };
  const tableStyle = { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden' };
  const thStyle = { backgroundColor: '#f1f5f9', padding: '15px', textAlign: 'left', color: '#475569', fontSize: '14px' };
  const tdStyle = { padding: '15px', borderBottom: '1px solid #eee' };
  const btnPrimary = { padding: '10px 20px', backgroundColor: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
  const inputStyle = { width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ccc', borderRadius: '6px', boxSizing: 'border-box' };

  return (
    <div style={{ display: 'flex', maxWidth: '1300px', margin: '40px auto', backgroundColor: '#f8fafc', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', minHeight: '750px', fontFamily: 'Arial, sans-serif' }}>

      {/* МЕНЮ */}
      <div style={{ width: '260px', backgroundColor: '#0f172a', color: '#94a3b8', padding: '30px 20px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ color: 'white', margin: '0 0 5px 0', fontSize: '20px' }}>АСТОРИЯ</h2>
        <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 30px 0' }}>Управление рестораном</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          {menuItems.map(item => (
            <div key={item.id} onClick={() => setTab(item.id)} style={{ cursor: 'pointer', padding: '12px 16px', backgroundColor: tab === item.id ? '#1e293b' : 'transparent', color: tab === item.id ? 'white' : '#94a3b8', borderRadius: '8px', fontSize: '14px' }}>{item.label}</div>
          ))}
        </div>
        <button onClick={() => { localStorage.clear(); navigate('/login'); window.location.reload(); }} style={{ padding: '10px', backgroundColor: 'transparent', border: '1px solid #334155', color: '#94a3b8', borderRadius: '8px', cursor: 'pointer' }}>Выйти</button>
      </div>

      {/* КОНТЕНТ */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto', maxHeight: '800px' }}>

        {/* ДАШБОРД */}
        {tab === 'dashboard' && (
          <div>
            <h1 style={{ fontSize: '28px', marginBottom: '20px' }}>Обзор системы</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
              <div style={cardStyle}><h3 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#64748b' }}>ВЫРУЧКА</h3><p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{stats.revenue} ₽</p></div>
              <div style={cardStyle}><h3 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#64748b' }}>СРЕДНИЙ ЧЕК</h3><p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{stats.avg_check} ₽</p></div>
              <div style={cardStyle}><h3 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#64748b' }}>АКТИВНЫЕ ЗАКАЗЫ</h3><p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{stats.active_orders}</p></div>
              <div style={cardStyle}><h3 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#64748b' }}>КЛИЕНТЫ</h3><p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{stats.total_clients}</p></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={cardStyle}>
                <h3>Топ-5 блюд</h3>
                {stats.top_dishes.map((d, i) => <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}><span>{d.name}</span><span>{d.sold} шт.</span></div>)}
              </div>
              <div style={cardStyle}>
                <h3>Информация</h3>
                <p style={{ fontSize: '14px', color: '#64748b' }}>Всего в меню {stats.total_dishes} блюд. Сотрудников: {stats.total_staff}.</p>
              </div>
            </div>
          </div>
        )}

        {/* ЗАКАЗЫ */}
        {tab === 'orders' && (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Заказы</h2>
            <table style={tableStyle}>
              <thead><tr><th style={thStyle}>ID</th><th style={thStyle}>Клиент</th><th style={thStyle}>Сумма</th><th style={thStyle}>Статус</th><th style={thStyle}>Действия</th></tr></thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id}>
                    <td style={tdStyle}>#{o.id}</td><td style={tdStyle}>{o.client}</td><td style={tdStyle}>{o.total} ₽</td>
                    <td style={tdStyle}>
                      <select value={o.status} onChange={(e) => handleStatusChange(o.id, e.target.value)} style={{padding:'5px', borderRadius:'5px'}}>
                        <option value="new">Новый</option><option value="in_progress">Готовится</option><option value="paid">Оплачен</option><option value="cancelled">Отменен</option>
                      </select>
                    </td>
                    <td style={tdStyle}><button onClick={() => handleDeleteOrder(o.id)} style={{color:'red', border:'none', background:'none', cursor:'pointer'}}>Удалить</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* МЕНЮ */}
        {tab === 'menu' && (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Меню</h2>
            <table style={tableStyle}>
              <thead><tr><th style={thStyle}>Фото</th><th style={thStyle}>Название</th><th style={thStyle}>Цена</th><th style={thStyle}>Действия</th></tr></thead>
              <tbody>
                {menu.map(d => (
                  <tr key={d.id}>
                    <td style={{...tdStyle, padding:'10px 15px'}}><img src={d.image} alt="" style={{width:'40px', height:'40px', borderRadius:'5px', objectFit:'cover'}}/></td>
                    <td style={tdStyle}>{d.name}</td>
                    <td style={tdStyle}><input type="number" defaultValue={d.price} onBlur={(e) => handlePriceChange(d.id, e.target.value)} style={{ width: '80px', padding: '5px', border: '1px solid #ccc', borderRadius: '5px' }} /></td>
                    <td style={tdStyle}><button onClick={() => handleDeleteDish(d.id)} style={{color:'red', border:'none', background:'none', cursor:'pointer'}}>Удалить</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* СОТРУДНИКИ (С добавлением) */}
        {tab === 'staff' && isAdmin && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '24px', margin: 0 }}>Сотрудники</h2>
              <button onClick={() => openModal('staff')} style={btnPrimary}>+ Добавить сотрудника</button>
            </div>
            <table style={tableStyle}>
              <thead><tr><th style={thStyle}>ФИО</th><th style={thStyle}>Логин</th><th style={thStyle}>Роль</th><th style={thStyle}>Действия</th></tr></thead>
              <tbody>
                {staff.map(s => (
                  <tr key={s.id}>
                    <td style={tdStyle}>{s.name}</td><td style={tdStyle}>{s.login}</td><td style={tdStyle}>{s.role}</td>
                    <td style={tdStyle}>
                      {s.login !== 'admin' ? (
                        <button onClick={() => handleDeleteStaff(s.id)} style={{color:'red', border:'none', background:'none', cursor:'pointer'}}>Удалить</button>
                      ) : <span style={{ color: '#ccc' }}>Защищен</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ПОСТАВЩИКИ (С добавлением) */}
        {tab === 'suppliers' && isAdmin && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '24px', margin: 0 }}>Поставщики</h2>
              <button onClick={() => openModal('supplier')} style={btnPrimary}>+ Добавить поставщика</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {suppliers.map(s => (
                <div key={s.id} style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{s.name}</h3>
                    <button onClick={() => handleDeleteSupplier(s.id)} style={{color:'red', border:'none', background:'none', cursor:'pointer', fontSize:'14px'}}>✕</button>
                  </div>
                  <p style={{ margin: 0, color: '#64748b' }}>Тел: {s.phone || 'Не указан'}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* СКЛАДЫ */}
        {tab === 'ingredients' && isAdmin && (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Склады</h2>
            <table style={tableStyle}>
              <thead><tr><th style={thStyle}>Продукт</th><th style={thStyle}>Ед.</th><th style={thStyle}>Остаток</th><th style={thStyle}>Мин.</th><th style={thStyle}>Обновить</th></tr></thead>
              <tbody>
                {ingredients.map(i => (
                  <tr key={i.id}>
                    <td style={tdStyle}>{i.name}</td><td style={tdStyle}>{i.unit}</td>
                    <td style={tdStyle}><span style={{ color: i.stock <= i.min_stock ? 'red' : 'green', fontWeight: 'bold' }}>{i.stock}</span></td>
                    <td style={tdStyle}>{i.min_stock}</td>
                    <td style={tdStyle}><input type="number" defaultValue={i.stock} onBlur={(e) => handleStockUpdate(i.id, e.target.value)} style={{ width: '80px', padding: '5px', border: '1px solid #ccc', borderRadius: '5px' }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* КЛИЕНТЫ И БРОНИ (Остались без изменений) */}
        {tab === 'clients' && isAdmin && <div><h2>Клиенты</h2>{clients.map(c => <div key={c.id} style={{...cardStyle, marginBottom:'10px'}}>{c.name} — {c.email} — {c.phone}</div>)}</div>}
        {tab === 'reservations' && <div><h2>Бронирования</h2>{reservations.map(r => <div key={r.id} style={{...cardStyle, marginBottom:'10px', display:'flex', justifyContent:'space-between'}}><span>{r.client} — Столик №{r.table} — {r.date} (Гостей: {r.guests})</span><button onClick={() => handleDeleteReservation(r.id)} style={{color:'red', border:'none', background:'none', cursor:'pointer'}}>Отменить</button></div>)}</div>}

      </div>

      {/* МОДАЛЬНОЕ ОКНО ДОБАВЛЕНИЯ */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '400px' }}>
            <h3 style={{ marginTop: 0 }}>Добавить {modalType === 'staff' ? 'сотрудника' : 'поставщика'}</h3>
            <form onSubmit={handleModalSubmit}>
              {modalType === 'staff' ? (
                <>
                  <input required placeholder="ФИО" style={inputStyle} onChange={e => setFormData({...formData, name: e.target.value})} />
                  <input required placeholder="Логин" style={inputStyle} onChange={e => setFormData({...formData, login: e.target.value})} />
                  <input required type="password" placeholder="Пароль" style={inputStyle} onChange={e => setFormData({...formData, password: e.target.value})} />
                </>
              ) : (
                <>
                  <input required placeholder="Название компании" style={inputStyle} onChange={e => setFormData({...formData, name: e.target.value})} />
                  <input required placeholder="Телефон" style={inputStyle} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </>
              )}
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" style={{...btnPrimary, flex: 1}}>Сохранить</button>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{...btnPrimary, flex: 1, backgroundColor: '#e2e8f0', color: '#0f172a'}}>Отмена</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}