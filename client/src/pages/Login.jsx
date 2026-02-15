import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
    const authContext = useContext(AuthContext);
    const { login, isAuthenticated } = authContext;
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const [formData, setFormData] = useState({
        email: 'demo@bellcorp.com',
        password: 'password123'
    });

    const { email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const [error, setError] = useState('');

    const onSubmit = async e => {
        e.preventDefault();
        setError('');
        if (email === '' || password === '') {
            setError('Please fill in all fields');
        } else {
            try {
                console.log('Logging in user:', { email });
                await login({
                    email,
                    password
                });
                console.log('Login successful');
            } catch (err) {
                console.error('Login error:', err);
                setError(err.response?.data?.msg || 'Login failed. Please check your credentials.');
            }
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-64px)] animate-fade-in p-4">
            <div className="w-full max-w-md glass p-8 rounded-3xl shadow-2xl animate-slide-up relative overflow-hidden">
                <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600 left-0"></div>
                <div className="text-center mb-8 mt-2">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 shadow-inner">
                        <LogIn className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Welcome Back</h2>
                    <p className="text-gray-500 text-sm dark:text-gray-400">Sign in to manage your expenses</p>
                </div>
                {error && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r" role="alert">
                        <p className="font-bold">Error</p>
                        <p>{error}</p>
                    </div>
                )}
                <form onSubmit={onSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2 ml-1" htmlFor="email">
                            Email Address
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={onChange}
                                className="input-field pl-10 bg-gray-50/50 focus:bg-white transition-colors"
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2 ml-1" htmlFor="password">
                            Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="password"
                                name="password"
                                value={password}
                                onChange={onChange}
                                className="input-field pl-10 bg-gray-50/50 focus:bg-white transition-colors"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full btn-primary py-3 text-lg font-bold shadow-blue-500/20 hover:shadow-blue-500/40"
                    >
                        Sign In
                    </button>
                    <p className="text-center text-gray-600 text-sm dark:text-gray-400 mt-6 bg-gray-50/50 p-4 rounded-xl">
                        Don't have an account? <Link to="/register" className="text-blue-600 hover:text-blue-700 font-bold hover:underline dark:text-blue-400 ml-1">Create account</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
