import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import TransactionForm from '../components/TransactionForm';
import { Trash2, Edit, Plus, Search, Filter, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const Transactions = () => {
    const { token } = useContext(AuthContext);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [currentTransaction, setCurrentTransaction] = useState(null);

    // Filters and Pagination
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchTransactions = async () => {
        setLoading(true);
        try {
            const config = {
                headers: { 'x-auth-token': token },
                params: {
                    search,
                    category,
                    startDate,
                    endDate,
                    page,
                    limit: 10
                }
            };
            const res = await axios.get('http://localhost:5000/api/transactions', config);
            setTransactions(res.data.transactions);
            setTotalPages(res.data.totalPages);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, [token, page, search, category, startDate, endDate]);

    const handleAdd = () => {
        setCurrentTransaction(null);
        setShowForm(true);
    };

    const handleEdit = (transaction) => {
        setCurrentTransaction(transaction);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            try {
                await axios.delete(`http://localhost:5000/api/transactions/${id}`, {
                    headers: { 'x-auth-token': token }
                });
                fetchTransactions();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleSubmit = async (formData) => {
        const config = {
            headers: {
                'x-auth-token': token,
                'Content-Type': 'application/json'
            }
        };

        try {
            if (currentTransaction) {
                await axios.put(`http://localhost:5000/api/transactions/${currentTransaction._id}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/transactions', formData, config);
            }
            setShowForm(false);
            fetchTransactions();
        } catch (err) {
            console.error(err);
        }
    };

    const handlePrevPage = () => {
        if (page > 1) setPage(page - 1);
    };

    const handleNextPage = () => {
        if (page < totalPages) setPage(page + 1);
    };

    return (
        <div className="max-w-7xl mx-auto pt-24 pb-12 px-4 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Transactions</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and track your financial records</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="btn-primary flex items-center justify-center"
                >
                    <Plus className="w-5 h-5 mr-2" /> Add Transaction
                </button>
            </div>

            {/* Filters */}
            <div className="card p-5 animate-slide-up">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search title or notes..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="input-field pl-10"
                        />
                    </div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Filter className="h-5 w-5 text-gray-400" />
                        </div>
                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className="input-field pl-10 appearance-none cursor-pointer"
                        >
                            <option value="">All Categories</option>
                            <option value="Food">Food</option>
                            <option value="Rent">Rent</option>
                            <option value="Utilities">Utilities</option>
                            <option value="Transport">Transport</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="date"
                            value={startDate}
                            onChange={e => setStartDate(e.target.value)}
                            className="input-field pl-10"
                        />
                    </div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="date"
                            value={endDate}
                            onChange={e => setEndDate(e.target.value)}
                            className="input-field pl-10"
                        />
                    </div>
                </div>
            </div>

            {/* Transactions List */}
            <div className="card overflow-hidden animate-slide-up animation-delay-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {loading ? (
                                <tr><td colSpan="5" className="text-center py-12 text-gray-500">Loading transactions...</td></tr>
                            ) : transactions.length === 0 ? (
                                <tr><td colSpan="5" className="text-center py-12 text-gray-500">No transactions found matching your criteria.</td></tr>
                            ) : (
                                transactions.map((t, index) => (
                                    <tr key={t._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{new Date(t.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{t.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${t.category === 'Food' ? 'bg-orange-100 text-orange-800' :
                                                    t.category === 'Rent' ? 'bg-red-100 text-red-800' :
                                                        t.category === 'Utilities' ? 'bg-yellow-100 text-yellow-800' :
                                                            t.category === 'Transport' ? 'bg-blue-100 text-blue-800' :
                                                                t.category === 'Entertainment' ? 'bg-purple-100 text-purple-800' :
                                                                    t.category === 'Healthcare' ? 'bg-green-100 text-green-800' :
                                                                        'bg-gray-100 text-gray-800'}`}>
                                                {t.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-gray-100">-${t.amount.toFixed(2)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => handleEdit(t)} className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 p-2 rounded-full transition-colors mr-2">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDelete(t._id)} className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 p-2 rounded-full transition-colors">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 flex items-center justify-between border-t border-gray-200 dark:border-gray-700">
                        <div className="flex-1 flex justify-between sm:hidden">
                            <button onClick={handlePrevPage} disabled={page === 1} className="btn-secondary text-xs">
                                Previous
                            </button>
                            <button onClick={handleNextPage} disabled={page === totalPages} className="btn-secondary text-xs">
                                Next
                            </button>
                        </div>
                        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                    Page <span className="font-medium">{page}</span> of <span className="font-medium">{totalPages}</span>
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrevPage}
                                    disabled={page === 1}
                                    className={`relative inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 ${page === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                                </button>
                                <button
                                    onClick={handleNextPage}
                                    disabled={page === totalPages}
                                    className={`relative inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 ${page === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    Next <ChevronRight className="h-4 w-4 ml-1" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {showForm && (
                <TransactionForm
                    transaction={currentTransaction}
                    onSubmit={handleSubmit}
                    onCancel={() => setShowForm(false)}
                />
            )}
        </div>
    );
};

export default Transactions;
