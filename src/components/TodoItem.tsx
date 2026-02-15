import { Todo } from "@/types/todo";
import { Trash2, Check } from "lucide-react";

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
    return (
        <div
            className={`flex items-center justify-between p-4 mb-2 rounded-lg transition-all duration-200 ${todo.completed
                ? "bg-gray-100 dark:bg-gray-800 opacity-75"
                : "bg-white dark:bg-gray-700 shadow-sm hover:shadow-md"
                }`}
        >
            <div className="flex items-center gap-3">
                <button
                    onClick={() => onToggle(todo.id)}
                    className={`p-2 rounded-full transition-colors ${todo.completed
                        ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-gray-100 text-gray-400 hover:bg-gray-200 dark:bg-gray-600 dark:hover:bg-gray-500"
                        }`}
                    aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
                >
                    {todo.completed ? <Check size={18} /> : <div className="w-[18px] h-[18px]" />}
                </button>
                <span
                    className={`text-lg transition-all ${todo.completed
                        ? "text-gray-400 line-through dark:text-gray-500"
                        : "text-gray-800 dark:text-gray-100"
                        }`}
                >
                    {todo.text}
                </span>
            </div>
            <button
                onClick={() => onDelete(todo.id)}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                aria-label="Delete todo"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
}
