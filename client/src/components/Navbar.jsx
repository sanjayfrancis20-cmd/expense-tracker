import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { LogOut, PieChart, List, User } from 'lucide-react';

const Navbar = () => {
    const { isAuthenticated, logout, user } = useContext(AuthContext);
    const location = useLocation();

    const onLogout = () => {
        logout();
    };

    const isActive = (path) => location.pathname === path;

    const navLinkClasses = (path) => `
        px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-all duration-200
        ${isActive(path)
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
            : 'text-gray-300 hover:text-white hover:bg-gray-700/50'}
    `;

    const authLinks = (
        <div className="flex items-center space-x-2 sm:space-x-4">
            <Link to="/" className={navLinkClasses('/')}>
                <PieChart className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link to="/transactions" className={navLinkClasses('/transactions')}>
                <List className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Transactions</span>
            </Link>

            <div className="h-6 w-px bg-gray-700 mx-2"></div>

            <div className="flex items-center text-gray-300 text-sm font-medium bg-gray-800/50 py-1.5 px-3 rounded-full border border-gray-700/50">
                <div className="bg-gradient-to-tr from-blue-500 to-purple-500 p-1 rounded-full mr-2">
                    <User className="w-3 h-3 text-white" />
                </div>
                {user?.username || 'User'}
            </div>

            <button onClick={onLogout} className="text-gray-400 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors" title="Logout">
                <LogOut className="w-5 h-5" />
            </button>
        </div>
    );

    const guestLinks = (
        <div className="flex items-center space-x-4">
            <Link to="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</Link>
            <Link to="/register" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 transition-all duration-200">
                Sign Up
            </Link>
        </div>
    );

    return (
        <nav className="fixed w-full top-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-800 shadow-2xl supports-[backdrop-filter]:bg-gray-900/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="group flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-2 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-200">
                                <span className="text-white font-bold text-lg">B</span>
                            </div>
                            <span className="text-white font-bold text-xl tracking-tight group-hover:text-blue-200 transition-colors">
                                Bellcorp<span className="text-blue-500">Expense</span>
                            </span>
                        </Link>
                    </div>
                    <div>
                        {isAuthenticated ? authLinks : guestLinks}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
