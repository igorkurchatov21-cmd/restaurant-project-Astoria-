import { useState } from 'react';
import api from '../api';

export default function Reservations() {
    const [formData, setFormData] = useState({ datetime: '', guests: 2 });
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.datetime) return setError("Пожалуйста, выберите дату и время");
        setError('');
        try {
            await api.post('/reservations/', formData);
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.error || "Ошибка бронирования. Войдите в систему как клиент.");
        }
    };

    return (
        <div className="max-w-lg mx-auto bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-xl mt-10 border border-neutral-200 dark:border-zinc-800">
            <h1 className="text-3xl font-extrabold mb-6 text-zinc-900 dark:text-white text-center">Бронирование столика</h1>
            {success ? (
                <div className="bg-green-100 text-green-800 p-6 rounded-xl text-center">
                    <h2 className="text-xl font-bold mb-2">Успешно!</h2>
                    <p>Мы ждем вас. Ваш столик забронирован.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {error && <div className="bg-red-100 text-red-700 p-3 rounded-xl text-sm">{error}</div>}

                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Дата и время:</label>
                    <input
                        type="datetime-local"
                        onChange={e => setFormData({...formData, datetime: e.target.value})}
                        className="border p-3 rounded-xl dark:bg-zinc-800 dark:text-white"
                        required
                    />

                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Количество гостей:</label>
                    <input
                        type="number" min="1" max="10"
                        value={formData.guests}
                        onChange={e => setFormData({...formData, guests: e.target.value})}
                        className="border p-3 rounded-xl dark:bg-zinc-800 dark:text-white"
                        required
                    />

                    <button type="submit" className="bg-orange-600 text-white p-3 rounded-xl hover:bg-orange-700 font-bold mt-2 transition-all">Забронировать</button>
                </form>
            )}
        </div>
    );
}