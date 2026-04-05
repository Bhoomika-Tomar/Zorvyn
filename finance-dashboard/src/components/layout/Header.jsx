import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";

const Header = () => {
  const { role, setRole } = useContext(AppContext);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
        Finance Dashboard
      </h1>

      <div className="flex gap-3 items-center">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border px-3 py-1 rounded dark:bg-gray-800 dark:text-white"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
};

export default Header;