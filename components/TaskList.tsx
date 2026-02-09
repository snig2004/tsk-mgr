'use client';
import { useTaskStore } from '@/store/useTaskStore';
import TaskItem from './TaskItem';

export default function TaskList() {
    const { tasks, toggleTask } = useTaskStore();

    return (
        <div className="space-y-1">
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={toggleTask} />
            ))}
        </div>
    );
}
