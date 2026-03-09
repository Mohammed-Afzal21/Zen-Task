import React from 'react';

const Dashboard = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.isComplete).length;
  const pending = total - completed;

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Welcome to your ZenTask Dashboard</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Tasks</h3>
          <p>{total}</p>
        </div>

        <div className="dashboard-card">
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>

        <div className="dashboard-card">
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
