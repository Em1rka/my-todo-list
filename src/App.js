import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, done: false };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>Список задач</h1>
      <TodoForm addTodo={addTodo} />
      
      {todos.length === 0 ? (
        <p>Список задач пуст</p>
      ) : (
        <TodoList todos={todos} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
      )}
    </div>
  );
}

export default App;