import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api';

export default function Home() {
    const [popularDishes, setPopularDishes] = useState([]);

    useEffect(() => {
        api.get('/menu/').then(res => {
            setPopularDishes(res.data.slice(0, 3));
        }).catch(() => {});
    }, []);

    return (
        <div className="-mx-8 -mt-8 bg-stone-50 dark:bg-zinc-950 min-h-screen">

            {/* ПОЛНОЭКРАННЫЙ БАННЕР */}
            <div className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-stone-900">
                {/* Фоновая картинка через CSS-стили (надежнее, чем тег img) */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
                ></div>

                {/* Затемнение для читаемости текста */}
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
                    <p className="text-stone-300 font-medium tracking-[0.3em] uppercase mb-6 text-xs">
                        Добро пожаловать в Асторию
                    </p>

                    {/* Классический шрифт с засечками */}
                    <h1 className="text-5xl md:text-7xl text-white mb-8 leading-tight font-serif">
                        Искусство <br/> европейской кухни
                    </h1>

                    <p className="text-lg md:text-xl text-stone-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                        Мы соединяем классические рецепты, свежие локальные продукты и безупречный сервис.
                        Оцените наше меню или забронируйте столик на вечер.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link to="/menu" className="w-full sm:w-auto bg-white text-stone-900 px-10 py-4 font-medium hover:bg-stone-200 transition-colors">
                            Смотреть меню
                        </Link>
                        <Link to="/reservations" className="w-full sm:w-auto border border-white text-white px-10 py-4 font-medium hover:bg-white hover:text-stone-900 transition-colors">
                            Забронировать столик
                        </Link>
                    </div>
                </div>
            </div>

            {/* Блок преимуществ (Минималистичный) */}
            <div className="max-w-6xl mx-auto px-8 py-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

                    <div>
                        <div className="w-12 h-[1px] bg-stone-400 mb-6"></div>
                        <h3 className="text-xl text-stone-900 dark:text-white mb-3 font-serif">Свежие продукты</h3>
                        <p className="text-stone-500 text-sm leading-relaxed">Ежедневно закупаем фермерские овощи, мясо и рыбу для наших блюд.</p>
                    </div>

                    <div>
                        <div className="w-12 h-[1px] bg-stone-400 mb-6"></div>
                        <h3 className="text-xl text-stone-900 dark:text-white mb-3 font-serif">Быстрая доставка</h3>
                        <p className="text-stone-500 text-sm leading-relaxed">Бережно упакуем и доставим ваш заказ горячим в течение 35 минут.</p>
                    </div>

                    <div>
                        <div className="w-12 h-[1px] bg-stone-400 mb-6"></div>
                        <h3 className="text-xl text-stone-900 dark:text-white mb-3 font-serif">Уютный зал</h3>
                        <p className="text-stone-500 text-sm leading-relaxed">Приглушенный свет, мягкие кресла и живая музыка по вечерам.</p>
                    </div>

                </div>
            </div>

            {/* Популярные блюда */}
            {popularDishes.length > 0 && (
                <div className="max-w-6xl mx-auto px-8 pb-24">
                    <div className="flex justify-between items-end mb-12 border-t border-stone-200 dark:border-zinc-800 pt-12">
                        <h2 className="text-3xl text-stone-900 dark:text-white font-serif">Избранное</h2>
                        <Link to="/menu" className="text-stone-500 hover:text-stone-900 dark:hover:text-white text-sm font-medium transition-colors border-b border-stone-300 hover:border-stone-900 pb-1">
                            Смотреть всё меню
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {popularDishes.map(dish => (
                            <div key={dish.id} className="group cursor-pointer" onClick={() => window.location.href = '/menu'}>
                                <div className="h-72 overflow-hidden bg-stone-200 dark:bg-zinc-900 mb-6">
                                    <img
                                        src={dish.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80'}
                                        alt={dish.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />
                                </div>
                                <h3 className="text-xl text-stone-900 dark:text-white mb-2 font-serif">{dish.name}</h3>
                                <p className="text-stone-900 dark:text-stone-400 font-bold">{dish.price} ₽</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
}