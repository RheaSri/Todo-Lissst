import { useEffect, useState } from "react";
import type { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onUpdate: (todo: Todo) => void;
  onDelete: () => void;
}

export default function TodoItem({todo, onUpdate, onDelete}: TodoItemProps){
    const [remaining, setRemaining]= useState("");

    useEffect(()=>{
        if(!todo.deadline) return;

        function updateRemaining(){
            const now= new Date();
            const deadline= new Date(todo.deadline);
            const diff= deadline.getTime() - now.getTime();

            if(diff<0){
                setRemaining("Sheep has died");
                return
            }

            const days= Math.floor(diff/(1000*60*60*24));
            const hours= Math.floor((diff/(1000*60*60))%60);
            const minutes= Math.floor((diff/(1000*60))%60);
            const seconds= Math.floor((diff/1000)%60);

            if(days>0){
                setRemaining(`${days}d ${hours}h ${minutes}m`);
            }
            else{
                setRemaining(`${hours}h ${minutes}m ${seconds}s`);
            }
        }

            updateRemaining();
            const interval= setInterval(updateRemaining, 1000);
            return ()=> clearInterval(interval);

    }, [todo.deadline])

     return (
    <div className="flex items-center justify-between border p-3 rounded mb-2 bg-purple-200 font-lazydog">
      <div className="flex flex-col">
        <input
          type="text"
          value={todo.title}
          onChange={(e) => onUpdate({ ...todo, title: e.target.value })}
          className="bg-transparent border-b border-gray-400 focus:outline-none"
        />
        {todo.deadline && (
          <span className="text-sm text-gray-700">⏳ {remaining}</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) =>
            onUpdate({ ...todo, completed: e.target.checked })
          }
        />
        <button onClick={onDelete} className="text-red-600 font-bold">
          ✕
        </button>
      </div>
    </div>
  );


}