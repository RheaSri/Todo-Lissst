import { useState, useEffect } from "react";
import type { Todo } from "./types/todo";
import TodoItem from "./components/TodoItem";
import { dummyData } from "./data/todos"; // optional

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : dummyData;
  });

  const [newTitle, setNewTitle] = useState("");
  const [newDeadline, setNewDeadline] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (!newTitle) return;

    const newTodo: Todo = {
      id: Date.now(),
      title: newTitle,
      completed: false,
      deadline: newDeadline,
    };

    setTodos([...todos, newTodo]);
    setNewTitle("");
    setNewDeadline("");
  }

  return (
    <main className="p-6 max-h-full max-w-full mx-auto bg-black font-lazydog">
      <h1 className="text-8xl font-bold text-center text-[#b62035] mt-8 mb-8">
        Todo Lissst
      </h1>

      {/* Add Todo */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Enter task"
          className="border rounded p-2 flex-1 bg-black text-white"
        />
        <input
          type="datetime-local"
          value={newDeadline}
          onChange={(e) => setNewDeadline(e.target.value)}
          className="border rounded p-2"
        />
        <button
          onClick={addTodo}
          className="bg-[#b62035] text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <div className="space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={(updated) =>
              setTodos(todos.map((t) => (t.id === updated.id ? updated : t)))
            }
            onDelete={() => setTodos(todos.filter((t) => t.id !== todo.id))}
          />
        ))}
      </div>
    </main>
  );
}

export default App;
