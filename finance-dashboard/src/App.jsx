import { AppProvider, AppContext } from "./context/AppContext";
import { useContext } from "react";
import Header from "./components/layout/Header";
import Container from "./components/layout/Container"; 
import SummaryCard from "./components/dashboard/SummaryCard";
import TransactionTable from "./components/transactions/TransactionTable";
import Insights from "./components/dashboard/Insights";
import { TrendChart, CategoryChart } from "./components/dashboard/Charts";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="min-h-screen bg-bgLight dark:bg-bgDark transition">
      <Container>
        <Header />

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <SummaryCard title="Balance" value={income - expense} type="balance" />
          <SummaryCard title="Income" value={income} type="income" />
          <SummaryCard title="Expenses" value={expense} type="expense" />
        </div>

        {/* Charts */}
        <div className="flex flex-col md:flex-row gap-6 mt-6">
          <TrendChart data={transactions} />
          <CategoryChart data={transactions} />
        </div>

        {/* Table */}
        <TransactionTable />

        {/* Insights */}
        <Insights />
      </Container>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}