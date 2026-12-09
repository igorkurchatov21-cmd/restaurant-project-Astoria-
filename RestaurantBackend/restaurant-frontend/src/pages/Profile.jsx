import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('orders');
    const [orders, setOrders] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [reviewOrder, setReviewOrder] = useState(null);
    const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
    const [reviewMsg, setReviewMsg] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user && user.role !== 'client') navigate('/admin');
    }, [user, navigate]);

    const loadData = () => {
        if (!user || user.role !== 'client') return;
        Promise.all([api.get('/orders/my').catch(() => ({ data: [] })), api.get('/reservations/my').catch(() => ({ data: [] }))]).then(([ordersRes, resRes]) => {
            setOrders(ordersRes.data);
            setReservations(resRes.data);
            setLoading(false);
        });
    };

    useEffect(() => {
        loadData();
        const interval = setInterval(loadData, 5000);
        return () => clearInterval(interval);
    }, [user]);

    const submitReview = async (e) => {
        e.preventDefault();
        try {
            await api.post('/reviews/', { ...reviewData, order_id: reviewOrder?.order_id || null });
            setReviewMsg("Спасибо! Ваш отзыв отправлен администратору.");
            setTimeout(() => { setReviewOrder(null); setReviewMsg(''); setReviewData({ rating: 5, comment: '' }); }, 2000);
        } catch (err) { setReviewMsg("Ошибка при отправке"); }
    };

    const handleLogout = () => { logout(); navigate('/login'); };

    const totalSpent = orders.filter(o => o.status === 'paid').reduce((sum, o) => sum + o.total, 0);
    const bonusPoints = Math.floor(totalSpent * 0.05);

    const getStatusBadge = (status) => {
        const badges = {
            'new': { text: 'Ожидает', color: 'bg-stone-100 text-stone-700 dark:bg-zinc-800 dark:text-zinc-300' },
            'in_progress': { text: 'Готовится', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 animate-pulse' },
            'ready': { text: 'Готов', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
            'paid': { text: 'Оплачен', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
            'cancelled': { text: 'Отменен', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' }
        };
        const b = badges[status] || badges['new'];
        return <span className={`text-xs px-3 py-1.5 rounded-lg font-bold ${b.color}`}>{b.text}</span>;
    };

    if (!user || user.role !== 'client') return null;

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-8">
                <h1 className="text-3xl font-extrabold text-stone-900 dark:text-white">Личный кабинет</h1>
                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 font-medium transition-colors">Выйти из аккаунта</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="flex flex-col gap-6">
                    <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-stone-200 dark:border-zinc-800 text-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4 shadow-lg">
                            {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                        </div>
                        <h2 className="text-2xl font-bold dark:text-white mb-1 capitalize">{user.name}</h2>
                        <p className="text-stone-500 text-sm mb-6">Клиент ресторана</p>
                        <div className="grid grid-cols-2 gap-4 border-t border-stone-100 dark:border-zinc-800 pt-6">
                            <div><p className="text-2xl font-extrabold text-stone-900 dark:text-white">{orders.length}</p><p className="text-xs text-stone-500 uppercase tracking-wider font-bold mt-1">Заказов</p></div>
                            <div><p className="text-2xl font-extrabold text-stone-900 dark:text-white">{reservations.length}</p><p className="text-xs text-stone-500 uppercase tracking-wider font-bold mt-1">Броней</p></div>
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 p-6 rounded-3xl shadow-xl text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-orange-500 rounded-full opacity-20 blur-2xl"></div>
                        <div className="relative z-10">
                            <p className="text-sm text-emerald-200 font-medium mb-1">Карта лояльности</p>
                            <h3 className="text-3xl font-extrabold mb-4">{bonusPoints} <span className="text-lg text-orange-400">Баллов</span></h3>
                            <p className="text-xs text-emerald-300">1 балл = 1 ₽ скидки. Начисляем 5% с каждого оплаченного заказа.</p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="flex gap-2 mb-6 bg-stone-200/50 dark:bg-zinc-900/50 p-1.5 rounded-2xl w-fit">
                        <button onClick={() => setActiveTab('orders')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'orders' ? 'bg-white dark:bg-zinc-800 text-orange-600 shadow-sm' : 'text-stone-500 hover:text-stone-700 dark:hover:text-zinc-300'}`}>Мои заказы</button>
                        <button onClick={() => setActiveTab('reservations')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'reservations' ? 'bg-white dark:bg-zinc-800 text-orange-600 shadow-sm' : 'text-stone-500 hover:text-stone-700 dark:hover:text-zinc-300'}`}>Мои брони</button>
                        <button onClick={() => setActiveTab('support')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'support' ? 'bg-white dark:bg-zinc-800 text-orange-600 shadow-sm' : 'text-stone-500 hover:text-stone-700 dark:hover:text-zinc-300'}`}>Поддержка</button>
                    </div>

                    {loading ? <div className="text-stone-500">Загрузка...</div> : (
                        <>
                            {activeTab === 'orders' && (
                                <div className="flex flex-col gap-4">
                                    {orders.length === 0 ? (
                                        <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-stone-200 dark:border-zinc-800 text-center">
                                            <p className="text-stone-500 mb-4">Вы пока не сделали ни одного заказа.</p>
                                            <button onClick={() => navigate('/menu')} className="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-700">Перейти в меню</button>
                                        </div>
                                    ) : orders.map(o => (
                                        <div key={o.order_id} className="bg-white dark:bg-zinc-900 p-5 rounded-2xl shadow-sm border border-stone-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:shadow-md">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-orange-50 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-orange-600 text-xl font-bold">#{o.order_id}</div>
                                                <div><p className="font-bold text-stone-900 dark:text-white mb-1">Заказ на {o.total} ₽</p><p className="text-sm text-stone-500">{o.date}</p></div>
                                            </div>
                                            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                                                {getStatusBadge(o.status)}
                                                {o.status === 'paid' && <button onClick={() => setReviewOrder(o)} className="text-sm bg-stone-100 dark:bg-zinc-800 hover:bg-orange-100 hover:text-orange-600 dark:hover:bg-zinc-700 px-4 py-2 rounded-xl font-bold transition-colors">Оценить</button>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === 'reservations' && (
                                <div className="flex flex-col gap-4">
                                    {reservations.length === 0 ? (
                                        <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-stone-200 dark:border-zinc-800 text-center">
                                            <p className="text-stone-500 mb-4">У вас нет броней.</p>
                                            <button onClick={() => navigate('/reservations')} className="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-700">Забронировать</button>
                                        </div>
                                    ) : reservations.map(r => (
                                        <div key={r.id} className="bg-white dark:bg-zinc-900 p-5 rounded-2xl shadow-sm border border-stone-200 dark:border-zinc-800 flex justify-between items-center">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-blue-50 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-blue-600 text-xl">📅</div>
                                                <div><p className="font-bold text-stone-900 dark:text-white mb-1">Столик на {r.guests} чел.</p><p className="text-sm text-stone-500">{r.date}</p></div>
                                            </div>
                                            <span className={`text-xs px-3 py-1.5 rounded-lg font-bold ${r.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-100 text-stone-500'}`}>{r.status === 'active' ? 'Активна' : 'Завершена'}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === 'support' && (
                                <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-sm border border-stone-200 dark:border-zinc-800">
                                    <h3 className="text-2xl font-bold dark:text-white mb-2">Оставить отзыв или жалобу</h3>
                                    <p className="text-stone-500 mb-6 text-sm">Напишите нам, если у вас возникли проблемы с заказом или обслуживанием.</p>
                                    {reviewMsg && <div className="bg-emerald-100 text-emerald-700 p-3 mb-4 rounded-xl font-medium">{reviewMsg}</div>}
                                    <form onSubmit={(e) => { setReviewOrder({}); submitReview(e); }} className="flex flex-col gap-5">
                                        <div>
                                            <label className="block text-sm font-bold mb-2 dark:text-zinc-300">Оценка ресторана:</label>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <button type="button" key={star} onClick={() => setReviewData({...reviewData, rating: star})} className={`text-3xl transition-transform hover:scale-110 ${reviewData.rating >= star ? 'text-orange-400' : 'text-stone-200 dark:text-zinc-700'}`}>★</button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-2 dark:text-zinc-300">Текст обращения:</label>
                                            <textarea rows="4" placeholder="Опишите ситуацию..." value={reviewData.comment} onChange={e => setReviewData({...reviewData, comment: e.target.value})} className="border p-3 rounded-xl w-full dark:bg-zinc-800 dark:text-white dark:border-zinc-700 focus:ring-2 focus:ring-emerald-500 outline-none resize-none" required></textarea>
                                        </div>
                                        <button type="submit" className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 font-bold shadow-lg transition-colors w-full md:w-auto self-start">Отправить обращение</button>
                                    </form>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {reviewOrder && reviewOrder.order_id && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl w-full max-w-md shadow-2xl">
                        <h3 className="text-2xl font-extrabold mb-2 dark:text-white text-center">Оцените заказ</h3>
                        <p className="text-center text-stone-500 mb-6">Заказ #{reviewOrder.order_id}</p>
                        {reviewMsg && <div className="bg-emerald-100 text-emerald-700 p-3 mb-4 rounded-xl text-center font-medium">{reviewMsg}</div>}
                        <form onSubmit={submitReview} className="flex flex-col gap-5">
                            <div className="flex justify-center gap-2">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button type="button" key={star} onClick={() => setReviewData({...reviewData, rating: star})} className={`text-4xl transition-transform hover:scale-110 ${reviewData.rating >= star ? 'text-orange-400' : 'text-stone-200 dark:text-zinc-700'}`}>★</button>
                                ))}
                            </div>
                            <textarea rows="3" placeholder="Что понравилось?" value={reviewData.comment} onChange={e => setReviewData({...reviewData, comment: e.target.value})} className="border p-3 rounded-xl w-full dark:bg-zinc-800 dark:text-white dark:border-zinc-700 focus:ring-2 focus:ring-emerald-500 outline-none resize-none" required></textarea>
                            <div className="flex gap-3 mt-2">
                                <button type="button" onClick={() => setReviewOrder(null)} className="flex-1 py-3 text-stone-600 bg-stone-100 hover:bg-stone-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 rounded-xl font-bold transition-colors">Отмена</button>
                                <button type="submit" className="flex-1 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 font-bold shadow-lg transition-colors">Отправить</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}