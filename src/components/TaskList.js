import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTodo } from '../features/todo/todoSlice';

const TaskList = ({ tasks, onToggle }) => {
  // Utilise la liste reçue en props (depuis App.js)
  if (tasks.length === 0) {
    return <p>Aucune tâche pour l’instant.</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id} style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
          {task.description}
          <button onClick={() => onToggle(task.id)}>
            {task.isDone ? 'Annuler' : 'Terminer'}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
