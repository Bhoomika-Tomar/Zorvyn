const SummaryCard = ({ title, value, type }) => {
    const colorMap = {
      balance: "text-primary",
      income: "text-success",
      expense: "text-danger",
    };
  
    return (
      <div className="bg-cardLight dark:bg-cardDark p-5 rounded-2xl shadow-sm hover:shadow-md transition">
        <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
        <h2 className={`text-2xl font-bold ${colorMap[type]}`}>
          ₹{value}
        </h2>
      </div>
    );
  };
  
  export default SummaryCard;