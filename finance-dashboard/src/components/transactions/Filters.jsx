import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Filters = () => {
  const { search, setSearch, filterType, setFilterType } =
    useContext(AppContext);

  return (
    <div className="flex gap-3 mb-3">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search category..."
        className="border p-2 w-full"
      />

      <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
        className="border p-2"
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
  );
};

export default Filters;