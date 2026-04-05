import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  
  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow mt-6">
        <h2 className="font-bold mb-2">Insights</h2>
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  //  Highest Spending Category
  const expenseMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      expenseMap[t.category] =
        (expenseMap[t.category] || 0) + t.amount;
    }
  });

  let highestCategory = "N/A";
  let highestAmount = 0;

  Object.keys(expenseMap).forEach((cat) => {
    if (expenseMap[cat] > highestAmount) {
      highestAmount = expenseMap[cat];
      highestCategory = cat;
    }
  });

  //  Monthly Comparison
  const monthlyData = {};

  transactions.forEach((t) => {
    const month = t.date?.slice(0, 7); // YYYY-MM

    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expense: 0 };
    }

    if (t.type === "income") {
      monthlyData[month].income += t.amount;
    } else {
      monthlyData[month].expense += t.amount;
    }
  });

  const latestMonth = Object.keys(monthlyData).sort().pop();
  const latest = monthlyData[latestMonth] || {
    income: 0,
    expense: 0,
  };

  //  Useful Observation (Savings)
  const savings = latest.income - latest.expense;

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow mt-6">
      <h2 className="font-bold mb-4 text-lg dark:text-white">
        Insights
      </h2>

      {/* Highest Spending */}
      <div className="mb-3">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Highest Spending Category
        </p>
        <p className="font-semibold text-red-500">
          {highestCategory} (₹{highestAmount})
        </p>
      </div>

      {/* Monthly Comparison */}
      <div className="mb-3">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Latest Month ({latestMonth})
        </p>
        <p className="text-green-500">
          Income: ₹{latest.income}
        </p>
        <p className="text-red-500">
          Expense: ₹{latest.expense}
        </p>
      </div>

      {/* Savings Insight */}
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Net Savings
        </p>
        <p
          className={
            savings >= 0 ? "text-green-500" : "text-red-500"
          }
        >
          ₹{savings}
        </p>
      </div>
    </div>
  );
};

export default Insights;