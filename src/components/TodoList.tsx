import { useState, useEffect } from 'react';
import { ListTodo, Trash2, Clock, CheckCircle2, Circle } from 'lucide-react';
import type { Todo, Priority } from '../App';
import '../styles/TodoList.css';

interface TodoListProps {
    todos: Todo[];
    toggleTodo: (id: string) => void;
    deleteTodo: (id: string) => void;
}

function PriorityBadge({ priority }: { priority: Priority }) {
    if (priority === 'Default') return null;
    const colors = {
        Medium: 'var(--accent-cyan)',
        High: '#f87171' // Red for High
    };
    return (
        <div className="list-priority-badge" style={{
            color: colors[priority],
            backgroundColor: `rgba(${priority === 'High' ? '248, 113, 113' : '0, 240, 255'}, 0.08)`,
            border: `1px solid rgba(${priority === 'High' ? '248, 113, 113' : '0, 240, 255'}, 0.2)`
        }}>
            <span className="dot" style={{ backgroundColor: colors[priority] }}></span>
            #{priority}
        </div>
    );
}

function TimeIndicator({ deadline, completed }: { deadline: string; completed: boolean }) {
    const [status, setStatus] = useState<'green' | 'yellow' | 'red'>('green');
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        if (completed) return;

        const calculateTime = () => {
            const now = new Date();
            const target = new Date(deadline);
            const diffMs = target.getTime() - now.getTime();

            if (diffMs < 0) {
                setStatus('red');
                setTimeLeft('Overdue');
                return;
            }

            const hoursLeft = diffMs / (1000 * 60 * 60);
            if (hoursLeft < 0.25) { // < 15 mins
                setStatus('red');
            } else if (hoursLeft < 2) {
                setStatus('yellow');
            } else {
                setStatus('green');
            }

            if (hoursLeft > 24) {
                const days = Math.floor(hoursLeft / 24);
                setTimeLeft(`${days}d left`);
            } else {
                const h = Math.floor(hoursLeft);
                const m = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
                setTimeLeft(h > 0 ? `${h}h ${m}m left` : `${m}m left`);
            }
        };

        calculateTime();
        // Snappy updates
        const interval = setInterval(calculateTime, 30000);
        return () => clearInterval(interval);
    }, [deadline, completed]);

    if (completed) return null;

    const colors = {
        green: '#34d399', // Bright appealing green
        yellow: '#facc15',
        red: '#f87171'
    };

    return (
        <div className="list-time-indicator" style={{ color: colors[status] }}>
            <Clock size={12} /> {timeLeft}
        </div>
    );
}

export function TodoList({ todos, toggleTodo, deleteTodo }: TodoListProps) {
    const [filter, setFilter] = useState<'All' | 'High'>('All');

    const filteredTodos = todos.filter(t => filter === 'All' ? true : t.priority === 'High');
    const completedCount = todos.filter(t => t.completed).length;

    return (
        <div className="animate-slide-up delay-200">
            <div className="glass-panel todo-list-card">
                <div className="todo-list-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <h2 className="todo-list-title" style={{ margin: 0 }}>
                            <ListTodo color="var(--accent-cyan)" /> My Tasks
                        </h2>

                        <div className="mac-filter-group">
                            <button
                                className={`mac-filter-btn ${filter === 'All' ? 'active' : ''}`}
                                onClick={() => setFilter('All')}
                            >
                                All
                            </button>
                            <button
                                className={`mac-filter-btn ${filter === 'High' ? 'active' : ''}`}
                                onClick={() => setFilter('High')}
                            >
                                High Priority
                            </button>
                        </div>
                    </div>

                    {todos.length > 0 && (
                        <span className="results-stats">
                            {completedCount} / {todos.length} Done
                        </span>
                    )}
                </div>

                {filteredTodos.length === 0 ? (
                    <div className="empty-state">
                        <p>{todos.length === 0 ? "You have no tasks yet. Add one above to get started!" : "No high priority tasks found."}</p>
                    </div>
                ) : (
                    <div className="todo-list">
                        {filteredTodos.map((todo, index) => (
                            <div
                                key={todo.id}
                                className={`todo-item animate-slide-up ${todo.completed ? 'completed' : ''}`}
                                style={{ animationDelay: `${Math.min(index * 50, 500)}ms` }}
                                onClick={() => toggleTodo(todo.id)}
                            >
                                <button className="custom-circle-check" aria-label="Toggle completion">
                                    {todo.completed ? (
                                        <CheckCircle2 color="var(--accent-cyan)" size={24} />
                                    ) : (
                                        <Circle className="uncheck-circle" size={24} />
                                    )}
                                </button>

                                <div className="todo-content">
                                    <p className="todo-item-text">{todo.title}</p>
                                    {todo.deadline && (
                                        <TimeIndicator deadline={todo.deadline} completed={todo.completed} />
                                    )}
                                </div>

                                <div className="todo-actions-right">
                                    <PriorityBadge priority={todo.priority} />
                                    <button
                                        className="delete-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            deleteTodo(todo.id);
                                        }}
                                        aria-label="Delete task"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
