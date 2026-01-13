import React from 'react';

function TodoItem({ todo, deleteTodo, toggleTodo }) {
  return (
    <li style={{ marginBottom: '10px' }}>
      <span 
        onClick={() => toggleTodo(todo.id)}
        style={{ 
          textDecoration: todo.done ? 'line-through' : 'none', 
          cursor: 'pointer',
          marginRight: '10px' 
        }}
      >
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>Удалить</button>
    </li>
  );
}

export default TodoItem;