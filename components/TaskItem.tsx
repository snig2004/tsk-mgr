import type { Task } from '@/store/useTaskStore';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
}

export default function TaskItem({ task, onToggle }: TaskItemProps) {
    return (
        <label className="flex items-center gap-x-4 py-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer group">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
                className="checkbox-custom h-6 w-6 rounded-lg border-2 border-gray-300 dark:border-gray-600 text-primary focus:ring-primary focus:ring-offset-0 transition-all cursor-pointer"
            />
            <span className={`text-[#111418] dark:text-gray-200 text-lg font-medium leading-normal group-hover:text-primary transition-colors ${task.completed ? 'line-through opacity-50' : ''}`}>
                {task.text}
            </span>
        </label>
    );
}
