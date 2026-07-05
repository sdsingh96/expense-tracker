import React from 'react';

const Dashboard = ({ salary, totalExpenses, savings, totalAccumulatedSavings, selectedMonth }) => {
  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <h3>Monthly Salary</h3>
        <p className="amount salary">£{salary.toFixed(2)}</p>
      </div>
      <div className="dashboard-card">
        <h3>Monthly Expenses</h3>
        <p className="amount expenses">£{totalExpenses.toFixed(2)}</p>
      </div>
      <div className="dashboard-card">
        <h3>Monthly Savings</h3>
        <p className={`amount ${savings >= 0 ? 'positive' : 'negative'}`}>
          £{savings.toFixed(2)}
        </p>
      </div>
      <div className="dashboard-card accumulated-card">
        <h3>Total Savings (as of {selectedMonth})</h3>
        <p className={`amount ${totalAccumulatedSavings >= 0 ? 'positive' : 'negative'}`}>
          £{totalAccumulatedSavings.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
