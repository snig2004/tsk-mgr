'use client';
import { useState } from 'react';
import { useTaskStore } from '@/store/useTaskStore';

export default function AddTask() {
    const addTask = useTaskStore((state) => state.addTask);
    const [text, setText] = useState('');

    const handleSubmit = () => {
        if (text.trim()) {
            addTask(text);
            setText('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div className="mt-12 space-y-4">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 px-1 uppercase tracking-wider" htmlFor="new-task">
                    Add a new task
                </label>
                <input
                    id="new-task"
                    type="text"
                    placeholder="e.g. Pay utilities bill"
                    className="form-input block w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-[#111418] dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary h-14 px-4 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
            </div>
            <button
                onClick={handleSubmit}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-primary/20"
            >
                <span className="material-symbols-outlined">add</span>
                <span className="text-lg">Add Task</span>
            </button>
        </div>
    );
}
