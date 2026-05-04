"use client";

import { useState } from "react";
import { Search, Trash2, Plus, ClipboardList } from "lucide-react";

type Todo = {
  id: number;
  text: string;
};

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: input.trim() }]);
    setInput("");
  };

  const clearTodos = () => {
    setTodos([]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") addTodo();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A1953] to-[#2d2b7a] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center gap-2">
          <ClipboardList size={28} className="text-[#1A1953]" />
          <h1 className="text-2xl font-bold text-[#1A1953]">My Todo List</h1>
        </div>

        {/* Input Row */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-black"
            />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              type="text"
              placeholder="Add a new task..."
              className="w-full h-11 pl-9 pr-4 text-black border-2 border-gray-200 focus:border-[#1A1953] rounded-xl text-sm outline-none transition"
            />
          </div>

          {/* Add Button */}
          <button
            onClick={addTodo}
            className="flex items-center gap-1 px-4 h-11 bg-[#1A1953] hover:bg-[#2d2b7a] text-white text-sm font-medium rounded-xl cursor-pointer transition"
          >
            <Plus size={16} />
            Add
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100" />

        {/* Todo List */}
        {todos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-2">
            <ClipboardList size={40} className="text-gray-200" />
            <p className="text-gray-400 text-sm">
              No tasks yet. Add one above!
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
            {todos.map((todo, idx) => (
              <li
                key={todo.id}
                className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 transition group"
              >
                {/* Index + Text */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-white bg-[#1A1953] rounded-full w-6 h-6 flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700 text-sm">{todo.text}</span>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="flex items-center gap-1 text-xs text-red-400 hover:text-white hover:bg-red-500 border border-transparent hover:border-red-500 px-2 py-1 rounded-lg transition opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={13} />
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        {todos.length > 0 && (
          <div className="flex items-center justify-between pt-1 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              {todos.length} task{todos.length !== 1 ? "s" : ""} total
            </p>
            <button
              onClick={clearTodos}
              className="flex items-center gap-1 text-xs text-white bg-[#FF3737] hover:bg-[#CE2626] px-3 py-1.5 rounded-lg transition cursor-pointer"
            >
              <Trash2 size={13} />
              Clear All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
