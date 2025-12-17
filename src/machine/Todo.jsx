import { useState } from "react";

export default function Todo() {
  let [task, setTask] = useState("");
  let [todo, setTodo] = useState([]);

  const handleAdd = () => {
    if (task.trim() !== "") {
      setTodo([...todo, task]);
      setTask("");
    }
  };

  const handleDelete = (index) => {
    const updateTodo = todo.filter((_, i) => i !== index);
    setTodo(updateTodo);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-5">
        {/* Heading */}
        <h1 className="text-xl font-bold text-white bg-blue-600 text-center p-3 rounded-md">
          Todo List
        </h1>

        {/* Input */}
        <div className="mt-4">
          <input
            type="text"
            className="w-full border-2 border-blue-500 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter your task"
          />
        </div>

        {/* Add Button */}
        <div className="mt-3">
          <button
            className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
            onClick={handleAdd}
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <div className="mt-4">
          <ul className="space-y-2">
            {todo.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-50 border rounded-md p-2"
              >
                <span className="text-gray-800">{item}</span>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 transition"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
