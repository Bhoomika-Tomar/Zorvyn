import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import Filters from "./Filters";
import AddTransactionModal from "./AddTransactionModal";

const TransactionTable = () => {
    const {
        transactions,
        search,
        filterType,
        deleteTransaction,
        updateTransaction,
        role,
    } = useContext(AppContext);

    const [editing, setEditing] = useState(null);

    const filtered = transactions.filter((t) => {
        return (
            t.category.toLowerCase().includes(search.toLowerCase()) &&
            (filterType === "all" || t.type === filterType)
        );
    });

    const handleSave = () => {
        updateTransaction(editing);
        setEditing(null);
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow mt-6">
            <h2 className="font-bold mb-3">Transactions</h2>
            <AddTransactionModal />

            <Filters />

            <table className="w-full text-sm">
                <thead className="text-gray-500 dark:text-gray-400 border-b">
                    <tr>
                        <th className="py-2">Date</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Type</th>
                        {role === "admin" && <th>Actions</th>}
                    </tr>
                </thead>

                <tbody>
                    {filtered.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="text-center py-4">
                                No transactions found
                            </td>
                        </tr>
                    ) : (
                        filtered.map((t) => (
                            <tr
                                key={t.id}
                                className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                                <td className="py-2">{t.date}</td>
                                <td>{t.category}</td>
                                <td
                                    className={
                                        t.type === "income"
                                            ? "text-green-500"
                                            : "text-red-500"
                                    }
                                >
                                    ₹{t.amount}
                                </td>
                                <td>{t.type}</td>

                                {role === "admin" && (
                                    <td className="flex gap-3 py-2">
                                        <button
                                            onClick={() => setEditing(t)}
                                            className="text-blue-500 hover:underline"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => {
                                                if (confirm("Delete this transaction?")) {
                                                    deleteTransaction(t.id);
                                                }
                                            }}
                                            className="text-red-500 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {/* EDIT MODAL */}
            {editing && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded w-80">
                        <h3 className="font-bold mb-3">Edit Transaction</h3>

                        <input
                            type="date"
                            value={editing.date}
                            onChange={(e) =>
                                setEditing({ ...editing, date: e.target.value })
                            }
                            className="border p-2 mb-2 w-full"
                        />

                        <input
                            type="number"
                            value={editing.amount}
                            onChange={(e) =>
                                setEditing({
                                    ...editing,
                                    amount: Number(e.target.value),
                                })
                            }
                            className="border p-2 mb-2 w-full"
                        />

                        <input
                            type="text"
                            value={editing.category}
                            onChange={(e) =>
                                setEditing({
                                    ...editing,
                                    category: e.target.value,
                                })
                            }
                            className="border p-2 mb-2 w-full"
                        />

                        <select
                            value={editing.type}
                            onChange={(e) =>
                                setEditing({
                                    ...editing,
                                    type: e.target.value,
                                })
                            }
                            className="border p-2 mb-3 w-full"
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>

                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setEditing(null)}
                                className="px-3 py-1 border rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSave}
                                className="bg-green-500 text-white px-3 py-1 rounded"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransactionTable;