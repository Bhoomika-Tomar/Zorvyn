import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";

const AddTransactionModal = () => {
  const { role, addTransaction } = useContext(AppContext);

  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const [error, setError] = useState("");

  //  Hide for viewer
  if (role !== "admin") return null;

  const handleSubmit = () => {
    if (!form.date || !form.amount || !form.category) {
      setError("All fields are required");
      return;
    }

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    // Reset form
    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });

    setError("");
    setOpen(false);
  };

  return (
    <div className="mb-4">
      {/* ADD BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="bg-primary text-white px-4 py-2 rounded hover:opacity-90 transition"
      >
        + Add Transaction
      </button>

      {/* MODAL */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold mb-3 dark:text-white">
              Add Transaction
            </h2>

            {error && (
              <p className="text-red-500 text-sm mb-2">{error}</p>
            )}

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
              className="border p-2 mb-2 w-full rounded"
            />

            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
              className="border p-2 mb-2 w-full rounded"
            />

            <input
              type="text"
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              className="border p-2 mb-2 w-full rounded"
            />

            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              className="border p-2 mb-3 w-full rounded"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="px-3 py-1 border rounded dark:text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="bg-green-500 text-white px-3 py-1 rounded hover:opacity-90"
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

export default AddTransactionModal;