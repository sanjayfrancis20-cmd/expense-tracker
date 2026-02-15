import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, UserPlus } from 'lucide-react';

const Register = () => {
    const authContext = useContext(AuthContext);
    const { register, isAuthenticated } = authContext;
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const [user, setUser] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const { username, email, password, confirmPassword } = user;

    const onChange = e => setUser({ ...user, [e.target.name]: e.target.value });

    const [error, setError] = useState('');

    const onSubmit = async e => {
        e.preventDefault();
        setError('');
        if (username === '' || email === '' || password === '') {
            setError('Please enter all fields');
        } else if (password !== confirmPassword) {
            setError('Passwords do not match');
        } else {
            try {
                console.log('Registering user:', { username, email });
                await register({
                    username,
                    email,
                    password
                });
                console.log('Registration successful');
            } catch (err) {
                console.error('Registration error:', err);
                const errorMsg = err.response?.data?.msg || 'Registration failed. Please try again.';
                setError(errorMsg);

                if (errorMsg === 'User already exists') {
                    setTimeout(() => {
                        navigate('/login');
                    }, 2000);
                }
            }
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-64px)] animate-fade-in p-4">
            <div className="w-full max-w-md glass p-8 rounded-3xl shadow-2xl animate-slide-up relative overflow-hidden">
                <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-green-400 to-blue-500 left-0"></div>
                <div className="text-center mb-8 mt-2">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 shadow-inner">
                        <UserPlus className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Create Account</h2>
                    <p className="text-gray-500 text-sm dark:text-gray-400">Start tracking your expenses today</p>
                </div>
                {error && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r" role="alert">
                        <p className="font-bold">Error</p>
                        <p>{error}</p>
                    </div>
                )}
                <form onSubmit={onSubmit} className="space-y-5">
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2 ml-1" htmlFor="username">
                            Username
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                name="username"
                                value={username}
                                onChange={onChange}
                                className="input-field pl-10 bg-gray-50/50 focus:bg-white transition-colors"
                                placeholder="johndoe"
                                required
                            />
                        </div>
                    </div>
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
                                minLength="6"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2 ml-1" htmlFor="confirmPassword">
                            Confirm Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={confirmPassword}
                                onChange={onChange}
                                className="input-field pl-10 bg-gray-50/50 focus:bg-white transition-colors"
                                placeholder="••••••••"
                                required
                                minLength="6"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full btn bg-green-600 hover:bg-green-700 text-white font-bold py-3 shadow-lg shadow-green-500/30 hover:shadow-green-500/50"
                    >
                        Create Account
                    </button>
                    <p className="text-center text-gray-600 text-sm dark:text-gray-400 mt-4 bg-gray-50/50 p-4 rounded-xl">
                        Already have an account? <Link to="/login" className="text-blue-600 hover:text-blue-700 font-bold hover:underline dark:text-blue-400 ml-1">Sign In</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;
