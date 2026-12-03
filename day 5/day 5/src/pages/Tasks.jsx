import { useEffect, useState } from "react";

export default function Tasks() {
  // useState stores data that, when changed, re-renders the component.
  const [tasks, setTasks] = useState([]);       // the API response
  const [loading, setLoading] = useState(true); // are we still waiting?
  const [error, setError] = useState(null);     // did something fail?

  // useEffect with [] runs once, after the first render - the right place
  // for an API call. The effect callback itself can't be async, so we
  // define an async function inside it and call it.
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos"
        );
        if (!response.ok) throw new Error("Failed to fetch tasks");

        const data = await response.json(); // parse JSON body
        setTasks(data);                     // save it -> triggers re-render
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);                  // runs on success AND failure
      }
    };

    fetchTasks();
  }, []);

  // Conditional rendering: show a different UI depending on state.
  if (loading) return <p className="text-slate-600">Loading tasks...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold text-slate-800">
        Tasks ({tasks.length})
      </h2>

      <div className="max-h-[75vh] overflow-auto rounded-lg border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="sticky top-0 bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Task Title</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {/* .map() turns each task object into one <tr>.
                `key` helps React track rows efficiently. */}
            {tasks.map((task) => (
              <tr key={task.id} className="border-t border-slate-200">
                <td className="px-4 py-3">{task.id}</td>
                <td className="px-4 py-3 capitalize">{task.title}</td>
                <td className="px-4 py-3">
                  {/* Ternary: completed true -> green badge, else yellow */}
                  {task.completed ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Completed
                    </span>
                  ) : (
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
