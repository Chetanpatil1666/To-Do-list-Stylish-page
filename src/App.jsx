import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);

  const getData = () => {
    fetch("https://dummyjson.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.todos))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 flex flex-col items-center p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-white drop-shadow-xl tracking-wide">
        🪶 Elegant Todo Dashboard
      </h1>

      <div className="overflow-x-auto w-full max-w-7xl rounded-2xl shadow-2xl backdrop-blur-lg bg-white/10 border border-white/20">
        <table className="min-w-full rounded-2xl overflow-hidden">
          <thead className="bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 text-white sticky top-0">
            <tr>
              <th className="px-6 py-3 text-left font-bold uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left font-bold uppercase tracking-wider">
                Todo
              </th>
              <th className="px-6 py-3 text-left font-bold uppercase tracking-wider">
                Completed
              </th>
              <th className="px-6 py-3 text-left font-bold uppercase tracking-wider">
                User ID
              </th>
            </tr>
          </thead>

          <tbody>
            {todos.map((rec, index) => (
              <tr
                key={rec.id}
                onClick={() => setSelectedRow(rec.id)}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedRow === rec.id
                    ? "bg-gradient-to-r from-indigo-600/60 to-purple-600/60 scale-[1.02] shadow-lg"
                    : index % 2 === 0
                    ? "bg-white/10 hover:bg-white/20"
                    : "bg-white/5 hover:bg-white/15"
                }`}
              >
                <td className="px-6 py-3 border-b border-white/10 text-white">
                  {rec.id}
                </td>
                <td className="px-6 py-3 border-b border-white/10 text-white">
                  {rec.todo}
                </td>
                <td className="px-6 py-3 border-b border-white/10 text-center">
                  <span
                    className={`px-4 py-1 rounded-full font-semibold text-white shadow-md ${
                      rec.completed
                        ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                        : "bg-gradient-to-r from-rose-400 to-rose-600"
                    }`}
                  >
                    {rec.completed ? "Yes" : "No"}
                  </span>
                </td>
                <td className="px-6 py-3 border-b border-white/10 text-white">
                  {rec.userId}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-gray-300 italic">
        ✨ Click on any row to highlight it — sleek & modern design
      </p>
    </div>
  );
}

export default App;
