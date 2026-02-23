import { useState } from 'react';
import { Header } from './components/Header';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import './index.css';

export type Priority = 'Default' | 'Medium' | 'High';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  deadline?: string;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = (title: string, priority: Priority, deadline?: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      priority,
      deadline
    };

    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="container">
      <Header />

      <main>
        <TodoInput onAdd={handleAddTodo} />

        <TodoList
          todos={todos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      </main>
    </div>
  );
}
