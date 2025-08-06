import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';

const AddTask = () => {
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.todos);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim() !== '') {
      // Créer un id unique simple (mieux avec uuid par ex)
      const newId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
      dispatch(addTodo({ id: newId, description, isDone: false }));
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Nouvelle tâche"
      />
      <button type="submit">Ajouter</button>
    </form>
  );
};

export default AddTask;

