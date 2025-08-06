import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import { toggleTodo, editTodo } from './features/todo/todoSlice';

function App() {
  const tasks = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [filter, setFilter] = useState('all'); // all, done, not_done

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not_done') return !task.isDone;
    return true;
  });

  const handleToggle = (id) => {
    dispatch(toggleTodo(id));
  };

  const handleEdit = (id, description) => {
    dispatch(editTodo({ id, description }));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>📝 Ma liste de tâches Redux</h1>
      <AddTask />
      <div>
        <button onClick={() => setFilter('all')}>Toutes</button>
        <button onClick={() => setFilter('done')}>Terminées</button>
        <button onClick={() => setFilter('not_done')}>À faire</button>
      </div>
      <TaskList tasks={filteredTasks} onToggle={handleToggle} onEdit={handleEdit} />
    </div>
  );
}

export default App;
