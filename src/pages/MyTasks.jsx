import React, { useState } from 'react';
import TaskItem from '../components/TaskItem';

const MyTasks = ({ tasks, setTasks }) => {
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim() === '') return;

    const newTaskObj = {
      id: Date.now(),
      text: newTask,
      isComplete: false
    };

    setTasks([...tasks, newTaskObj]);
    setNewTask('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  };

  return (
    <div className="task-container">
      <h2 className="task-title">My Tasks</h2>

      <div className="task-input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="task-input"
        />
        <button onClick={addTask} className="task-add-btn">Add</button>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p style={{ color: 'gray', fontStyle: 'italic' }}>No tasks yet. Add some!</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              {...task}
              toggle={toggleComplete}
              deleteTask={deleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default MyTasks;
