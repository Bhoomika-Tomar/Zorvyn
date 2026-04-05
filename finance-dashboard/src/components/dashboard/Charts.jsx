import {
    LineChart,
    Line,
    PieChart,
    Pie,
    Tooltip,
    XAxis,
    YAxis,
    Cell,
  } from "recharts";
  
  export const TrendChart = ({ data }) => (
    <div className="bg-cardLight dark:bg-cardDark p-4 rounded-xl shadow">
      <h3 className="mb-2 font-semibold">Balance Trend</h3>
      <LineChart width={500} height={250} data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line dataKey="amount" stroke="#4f46e5" strokeWidth={3} />
      </LineChart>
    </div>
  );
  
  export const CategoryChart = ({ data }) => {
    const grouped = {};
  
    data.forEach((t) => {
      if (t.type === "expense") {
        grouped[t.category] = (grouped[t.category] || 0) + t.amount;
      }
    });
  
    const formatted = Object.keys(grouped).map((k) => ({
      category: k,
      amount: grouped[k],
    }));
  
    const COLORS = ["#4f46e5", "#06b6d4", "#22c55e", "#f59e0b", "#ef4444"];
  
    return (
      <div className="bg-cardLight dark:bg-cardDark p-4 rounded-xl shadow">
        <h3 className="mb-2 font-semibold">Spending Breakdown</h3>
        <PieChart width={300} height={250}>
          <Pie data={formatted} dataKey="amount">
            {formatted.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>
    );
  };