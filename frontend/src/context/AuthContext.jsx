import React, { createContext, useContext, useReducer, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: true,
  error: null
};

function authReducer(state, action) {
  switch (action.type) {
    case 'AUTH_START':
      return { ...state, loading: true, error: null };
    case 'AUTH_SUCCESS':
      return { ...state, loading: false, user: action.payload.user, token: action.payload.token };
    case 'AUTH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, token: null, loading: false };
    case 'SET_USER':
      return { ...state, user: action.payload, loading: false };
    default:
      return state;
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const initAuth = async () => {
      if (state.token) {
        try {
          const res = await api.get('/auth/me');
          dispatch({ type: 'SET_USER', payload: res.data.data });
        } catch (err) {
          localStorage.removeItem('token');
          dispatch({ type: 'LOGOUT' });
        }
      } else {
        dispatch({ type: 'SET_USER', payload: null });
      }
    };
    initAuth();
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data.data;
      localStorage.setItem('token', token);
      dispatch({ type: 'AUTH_SUCCESS', payload: { token, user } });
      return true;
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR', payload: err.response?.data?.error || 'Error al iniciar sesión' });
      throw err;
    }
  };

  const register = async (userData) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const res = await api.post('/auth/register', userData);
      const { token, user } = res.data.data;
      localStorage.setItem('token', token);
      dispatch({ type: 'AUTH_SUCCESS', payload: { token, user } });
      return true;
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR', payload: err.response?.data?.error || 'Error en el registro' });
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
