import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // При загрузке сайта проверяем, есть ли сохраненный токен
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');
        const name = localStorage.getItem('name');

        if (token && role && name) {
            setUser({ token, role, name });
        }
        setLoading(false);
    }, []);

    const saveUserData = (data) => {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('name', data.name);
        setUser({ token: data.token, role: data.role, name: data.name });
    };

    const login = async (loginVal, password) => {
        const res = await api.post('/auth/login', { login: loginVal, password });
        saveUserData(res.data);
    };

    const register = async (userData) => {
        const res = await api.post('/auth/register', userData);
        saveUserData(res.data);
    };

    const logout = () => {
        localStorage.clear();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);