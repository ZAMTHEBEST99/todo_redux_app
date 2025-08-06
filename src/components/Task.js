// src/components/Task.js
import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask } from '../features/todo/todoSlice';

const Task = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        background: task.isDone ? '#d4edda' : '#f8d7da',
      }}
    >
      <span
        style={{
          textDecoration: task.isDone ? 'line-through' : 'none',
        }}
      >
        {task.description}
      </span>
      <div>
        <button onClick={() => dispatch(toggleTask(task.id))}>
          {task.isDone ? 'Annuler' : 'Valider'}
        </button>
        <button
          onClick={() => dispatch(deleteTask(task.id))}
          style={{ marginLeft: '10px' }}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default Task;
