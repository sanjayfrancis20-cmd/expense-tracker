import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const TransactionForm = ({ transaction, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
        notes: ''
    });

    useEffect(() => {
        if (transaction) {
            setFormData({
                title: transaction.title,
                amount: transaction.amount,
                category: transaction.category,
                date: new Date(transaction.date).toISOString().split('T')[0],
                notes: transaction.notes || ''
            });
        }
    }, [transaction]);

    const { title, amount, category, date, notes } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = e => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                {/* Background overlay */}
                <div
                    className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity animate-fade-in"
                    aria-hidden="true"
                    onClick={onCancel}
                ></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                {/* Modal panel */}
                <div className="relative inline-block align-bottom bg-white dark:bg-gray-800 rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full animate-scale-up">
                    <div className="absolute top-0 right-0 pt-4 pr-4">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="bg-gray-100 dark:bg-gray-700 rounded-full p-2 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            <span className="sr-only">Close</span>
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </div>

                    <div className="px-6 pt-6 pb-4">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1" id="modal-title">
                            {transaction ? 'Edit Transaction' : 'New Transaction'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {transaction ? 'Update the details of your transaction below.' : 'Enter the details of your new expense.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-5">
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-2">Title</label>
                            <input
                                type="text"
                                name="title"
                                value={title}
                                onChange={onChange}
                                className="input-field"
                                required
                                placeholder="e.g. Grocery Shopping"
                                autoFocus
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-2">Amount</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                                    <input
                                        type="number"
                                        name="amount"
                                        value={amount}
                                        onChange={onChange}
                                        className="input-field pl-8"
                                        required
                                        placeholder="0.00"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-2">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={date}
                                    onChange={onChange}
                                    className="input-field"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-2">Category</label>
                            <div className="relative">
                                <select
                                    name="category"
                                    value={category}
                                    onChange={onChange}
                                    className="input-field appearance-none cursor-pointer"
                                >
                                    <option value="Food">Food & Dining</option>
                                    <option value="Rent">Rent & Housing</option>
                                    <option value="Utilities">Utilities & Bills</option>
                                    <option value="Transport">Transportation</option>
                                    <option value="Entertainment">Entertainment</option>
                                    <option value="Healthcare">Healthcare</option>
                                    <option value="Other">Other</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-2">Notes</label>
                            <textarea
                                name="notes"
                                value={notes}
                                onChange={onChange}
                                className="input-field min-h-[100px] resize-none"
                                placeholder="Add any optional notes here..."
                            />
                        </div>

                        <div className="mt-8 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="px-5 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:ring-2 focus:ring-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                {transaction ? 'Save Changes' : 'Add Transaction'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TransactionForm;
