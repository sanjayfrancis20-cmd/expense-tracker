import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Wallet, TrendingUp, Calendar } from 'lucide-react';

const Dashboard = () => {
    const { token, user } = useContext(AuthContext);
    const [summary, setSummary] = useState({ total: 0, categoryBreakdown: {} });
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [displayedTotal, setDisplayedTotal] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const config = {
                    headers: { 'x-auth-token': token }
                };

                // Get Summary
                const resSummary = await axios.get('http://localhost:5000/api/transactions/summary', config);
                setSummary(resSummary.data);

                // Get Recent Transactions
                const resRecent = await axios.get('http://localhost:5000/api/transactions?limit=5', config);
                setRecentTransactions(resRecent.data.transactions);

                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchData();
    }, [token]);

    // Count-up animation effect
    useEffect(() => {
        if (!loading && summary.total > 0) {
            const duration = 1500; // ms
            const steps = 60;
            const increment = summary.total / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= summary.total) {
                    setDisplayedTotal(summary.total);
                    clearInterval(timer);
                } else {
                    setDisplayedTotal(current);
                }
            }, duration / steps);

            return () => clearInterval(timer);
        } else if (!loading) {
            setDisplayedTotal(summary.total);
        }
    }, [loading, summary.total]);

    const data = Object.keys(summary.categoryBreakdown).map(key => ({
        name: key,
        value: summary.categoryBreakdown[key]
    }));

    const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#6366F1'];

    if (loading) return (
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto pt-24 pb-12 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, {user?.username}!</p>
                </div>
                <Link to="/transactions" className="btn-primary flex items-center justify-center w-full md:w-auto">
                    View All Transactions <ArrowUpRight className="ml-2 w-4 h-4" />
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Total Expenses Card */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="flex items-center space-x-3 mb-4 opacity-80">
                                <Wallet className="w-6 h-6" />
                                <span className="font-medium text-lg">Total Expenses</span>
                            </div>
                            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                                ${displayedTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </h2>
                            <div className="flex items-center text-blue-100 bg-blue-500/20 w-fit px-4 py-2 rounded-full backdrop-blur-sm">
                                <TrendingUp className="w-4 h-4 mr-2" />
                                <span className="text-sm font-medium">Tracking all your interactions</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Transactions List */}
                    <div className="card p-6 animate-slide-up animation-delay-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                                <Calendar className="w-5 h-5 mr-2 text-blue-500" />
                                Recent Activity
                            </h3>
                            <Link to="/transactions" className="text-sm text-blue-600 hover:text-blue-800 font-medium">See all</Link>
                        </div>
                        <ul className="space-y-4">
                            {recentTransactions.map((transaction, index) => (
                                <li key={transaction._id} className="flex justify-between items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-all duration-200 border border-transparent hover:border-gray-100 dark:hover:border-gray-700 group">
                                    <div className="flex items-center space-x-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md
                                            ${index % 3 === 0 ? 'bg-blue-500' : index % 3 === 1 ? 'bg-purple-500' : 'bg-pink-500'}
                                        `}>
                                            {transaction.category[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{transaction.title}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(transaction.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <span className="font-bold text-gray-900 dark:text-white">-${transaction.amount.toFixed(2)}</span>
                                </li>
                            ))}
                            {recentTransactions.length === 0 && (
                                <li className="text-gray-400 text-center py-8 italic">No recent transactions found.</li>
                            )}
                        </ul>
                    </div>
                </div>

                {/* Category Breakdown Chart */}
                <div className="card p-6 flex flex-col h-auto lg:h-full animate-slide-up animation-delay-400">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Spending Breakdown</h3>
                    <div className="flex-grow min-h-[300px]">
                        {data.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="outline-none" />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                            borderRadius: '12px',
                                            border: 'none',
                                            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
                                        }}
                                        itemStyle={{ color: '#1F2937', fontWeight: 600 }}
                                        formatter={(value) => [`$${value.toFixed(2)}`, 'Amount']}
                                    />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                        iconType="circle"
                                        formatter={(value, entry) => <span className="text-gray-600 dark:text-gray-300 text-sm ml-1">{value}</span>}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                <PieChart className="w-16 h-16 mb-4 opacity-20" />
                                <p>No data available</p>
                            </div>
                        )}
                    </div>
                    {data.length > 0 && (
                        <div className="mt-6 space-y-2">
                            {data.slice(0, 3).map((item, index) => (
                                <div key={index} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center">
                                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                        <span className="text-gray-600 dark:text-gray-300">{item.name}</span>
                                    </div>
                                    <span className="font-medium text-gray-900 dark:text-white">${item.value.toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
