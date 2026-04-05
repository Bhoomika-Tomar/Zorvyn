import { createContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { transactionsData } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Persistent state
  const [transactions, setTransactions] = useLocalStorage(
    "transactions",
    transactionsData || []
  );

  // UI state
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  //  ADD TRANSACTION
  const addTransaction = (tx) => {
    if (!tx) return;

    const newTx = {
      id: Date.now(),
      date: tx.date || "",
      amount: Number(tx.amount) || 0,
      category: tx.category || "",
      type: tx.type || "expense",
    };

    setTransactions((prev) => [...prev, newTx]);
  };

  // DELETE TRANSACTION
  const deleteTransaction = (id) => {
    if (!id) return;

    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  //  UPDATE TRANSACTION
  const updateTransaction = (updatedTx) => {
    if (!updatedTx || !updatedTx.id) return;

    setTransactions((prev) =>
      prev.map((t) =>
        t.id === updatedTx.id
          ? {
              ...t,
              date: updatedTx.date ?? t.date,
              amount: Number(updatedTx.amount) || t.amount,
              category: updatedTx.category ?? t.category,
              type: updatedTx.type ?? t.type,
            }
          : t
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,

        role,
        setRole,

        search,
        setSearch,

        filterType,
        setFilterType,

        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};