import { useEffect, useState } from "react";
import type { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onUpdate: (todo: Todo) => void;
  onDelete: () => void;
}

export default function TodoItem({todo, onUpdate, onDelete}: TodoItemProps){
    const [remaining, setRemaining]= useState("");

    useEffect(() => {
      if (!todo.deadline) return;

      function updateRemaining() {
        const now = new Date();
        const deadline = new Date(todo.deadline);

        // Check for invalid date
        if (isNaN(deadline.getTime())) {
          setRemaining("Invalid deadline");
          return;
        }

        const diff = deadline.getTime() - now.getTime();

        if(todo.completed){
          setRemaining("Sheep is saved");
          return;
        }

        if (diff <= 0 && !todo.completed) {
          setRemaining("Sheep has died");
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        if (days > 0) {
          setRemaining(`${days}d ${hours}h ${minutes}m`);
        } else {
          setRemaining(`${hours}h ${minutes}m ${seconds}s`);
        }

      }

      updateRemaining();
      const interval = setInterval(updateRemaining, 1000);
      return () => clearInterval(interval);
    }, [todo.completed, todo.deadline]);


     return (
    <div className="flex items-center justify-center gap-4 border p-3 rounded mb-2 bg-[#98d3e5] font-lazydog">
      <div className="flex items-center gap-2">
         <label
            onClick={() => {
              onUpdate({ ...todo, completed: !todo.completed });
            }}
            className={`cursor-pointer text-3xl ${todo.completed ? "line-through" : ""}`}
          >
          {todo.title}</label>
          {todo.deadline && (
            <span className="text-[20px] text-[#1e12ff]">{remaining}</span>
          )}
       </div>

      <div className="flex items-center gap-2">
        <button onClick={onDelete} className="text-xl text-red-600 font-extrabold">
          ✕
        </button>
      </div>
    </div>
  );


}