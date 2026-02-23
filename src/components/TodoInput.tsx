import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import type { Priority } from '../App';
import '../styles/TodoInput.css';

interface TodoInputProps {
    onAdd: (title: string, priority: Priority, deadline?: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<Priority>('Default');
    const [deadline, setDeadline] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title.trim(), priority, deadline || undefined);
        setTitle('');
        setPriority('Default');
        setDeadline('');
    };

    return (
        <div className="glass-panel input-panel animate-slide-up delay-100" style={{ marginBottom: '2rem' }}>
            <form onSubmit={handleSubmit} className="todo-input-container">
                <input
                    type="text"
                    className="todo-input main-input"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    autoFocus
                />

                <div className="inline-options-group">
                    <select
                        className={`inline-select priority-select ${priority.toLowerCase()}`}
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as Priority)}
                        aria-label="Priority"
                    >
                        <option value="Default">Normal</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                    <input
                        type="datetime-local"
                        className="inline-datetime"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        aria-label="Deadline"
                    />

                    <button
                        type="submit"
                        className="add-btn-primary"
                        disabled={!title.trim()}
                        aria-label="Add Task"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </form>
        </div>
    );
}
