import { createContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN_SUCCESS':
        case 'REGISTER_SUCCESS':
            localStorage.setItem('token', action.payload.token);
            return {
                ...state,
                token: action.payload.token,
                isAuthenticated: true,
                loading: false
            };
        case 'AUTH_ERROR':
        case 'LOGIN_FAIL':
        case 'LOGOUT':
            localStorage.removeItem('token');
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                loading: false,
                user: null
            };
        case 'USER_LOADED':
            return {
                ...state,
                isAuthenticated: true,
                loading: false,
                user: action.payload
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const initialState = {
        token: localStorage.getItem('token'),
        isAuthenticated: null,
        loading: true,
        user: null
    };

    const [state, dispatch] = useReducer(authReducer, initialState);

    // Set auth token for all requests
    if (state.token) {
        axios.defaults.headers.common['x-auth-token'] = state.token;
    } else {
        delete axios.defaults.headers.common['x-auth-token'];
    }

    const loadUser = async () => {
        if (localStorage.getItem('token')) {
            axios.defaults.headers.common['x-auth-token'] = localStorage.getItem('token');
        } else {
            // dispatch({ type: 'AUTH_ERROR' }); // Don't dispatch error if just no token, just return
            return;
        }

        try {
            console.log('Loading user with token:', localStorage.getItem('token'));
            const res = await axios.get('http://localhost:5000/api/auth/user');
            console.log('User loaded successfully:', res.data);
            dispatch({
                type: 'USER_LOADED',
                payload: res.data
            });
        } catch (err) {
            console.error('Load user error:', err.response?.data || err.message);
            dispatch({ type: 'AUTH_ERROR' });
        }
    };

    const register = async (formData) => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData, config);
            console.log('Register success response:', res.data);
            dispatch({
                type: 'REGISTER_SUCCESS',
                payload: res.data
            });
            // localStorage is set synchronously in reducer? No, reducer returns new state. 
            // WAIT. Reducer runs AFTER dispatch. 
            // But we have: localStorage.setItem('token', action.payload.token); in reducer.
            // Dispatch is synchronous? React state updates are scheduled, but reducers usually run. 
            // However, effects run after render. 
            // Let's manually set localStorage here to be safe before calling loadUser.
            localStorage.setItem('token', res.data.token);
            loadUser();
        } catch (err) {
            console.error('Register error:', err.response?.data || err.message);
            dispatch({
                type: 'REGISTER_FAIL',
                payload: err.response?.data?.msg || 'Registration failed'
            });
            throw err;
        }
    };

    const login = async (formData) => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData, config);
            console.log('Login success response:', res.data);
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: res.data
            });
            localStorage.setItem('token', res.data.token); // Ensure token is set
            loadUser();
        } catch (err) {
            console.error('Login error:', err.response?.data || err.message);
            dispatch({
                type: 'LOGIN_FAIL',
                payload: err.response?.data?.msg || 'Login failed'
            });
            throw err;
        }
    };

    const logout = () => dispatch({ type: 'LOGOUT' });

    useEffect(() => {
        console.log('AuthContext mounted, loading user...');
        loadUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                loading: state.loading,
                user: state.user,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
