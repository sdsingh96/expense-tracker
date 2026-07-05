import React, { useState, useMemo, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';
import CsvControls from './components/CsvControls';
import './App.css';

function App() {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  });
  const [salary, setSalary] = useState(() => {
    const saved = localStorage.getItem('expenseModel_salary');
    return saved ? parseFloat(saved) : 0;
  });
  
  const [startingCapital, setStartingCapital] = useState(() => {
    const saved = localStorage.getItem('expenseModel_startingCapital');
    return saved ? parseFloat(saved) : 0;
  });

  const [startMonth, setStartMonth] = useState(() => {
    const saved = localStorage.getItem('expenseModel_startMonth');
    if (saved) return saved;
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  });
  
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenseModel_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('expenseModel_salary', salary.toString());
  }, [salary]);

  useEffect(() => {
    localStorage.setItem('expenseModel_startingCapital', startingCapital.toString());
  }, [startingCapital]);

  useEffect(() => {
    localStorage.setItem('expenseModel_startMonth', startMonth);
  }, [startMonth]);

  useEffect(() => {
    localStorage.setItem('expenseModel_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset all data? This cannot be undone.")) {
      localStorage.removeItem('expenseModel_salary');
      localStorage.removeItem('expenseModel_expenses');
      localStorage.removeItem('expenseModel_startingCapital');
      localStorage.removeItem('expenseModel_startMonth');
      setSalary(0);
      setStartingCapital(0);
      const today = new Date();
      setStartMonth(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`);
      setExpenses([]);
    }
  };

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      if (!expense.startDate) return true; // Fallback for existing data without a startDate
      if (expense.frequency === 'One-time') {
        return expense.startDate === selectedMonth;
      }
      return expense.startDate <= selectedMonth;
    });
  }, [expenses, selectedMonth]);

  const totalMonthlyExpenses = useMemo(() => {
    return filteredExpenses.reduce((total, expense) => {
      let monthlyAmount = 0;
      if (expense.frequency === 'Weekly') {
        monthlyAmount = expense.amount * 4.3333;
      } else if (expense.frequency === 'Annual') {
        monthlyAmount = expense.amount / 12;
      } else {
        monthlyAmount = expense.amount;
      }
      return total + monthlyAmount;
    }, 0);
  }, [filteredExpenses]);

  const monthlySavings = salary - totalMonthlyExpenses;

  const totalAccumulatedSavings = useMemo(() => {
    if (selectedMonth < startMonth) return startingCapital;
    
    let current = new Date(`${startMonth}-01T00:00:00`);
    const endDate = new Date(`${selectedMonth}-01T00:00:00`);
    
    let totalSavings = startingCapital;
    
    while (current <= endDate) {
      const year = current.getFullYear();
      const monthStr = String(current.getMonth() + 1).padStart(2, '0');
      const monthKey = `${year}-${monthStr}`;
      
      const monthExpenses = expenses.filter(expense => {
        if (!expense.startDate) return true;
        if (expense.frequency === 'One-time') {
          return expense.startDate === monthKey;
        }
        return expense.startDate <= monthKey;
      });
      
      const monthlyTotal = monthExpenses.reduce((total, expense) => {
        let amt = 0;
        if (expense.frequency === 'Weekly') amt = expense.amount * 4.3333;
        else if (expense.frequency === 'Annual') amt = expense.amount / 12;
        else amt = expense.amount;
        return total + amt;
      }, 0);
      
      totalSavings += (salary - monthlyTotal);
      current.setMonth(current.getMonth() + 1);
    }
    
    return totalSavings;
  }, [selectedMonth, startMonth, startingCapital, salary, expenses]);

  const handleAddExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-top">
          <h1>Expense Tracker</h1>
          <button className="btn-reset" onClick={handleResetData}>Reset Data</button>
        </div>
        <p>Model your monthly savings and plan your financial future</p>
        <div className="month-picker-container">
          <label htmlFor="monthPicker">Viewing Month: </label>
          <input 
            type="month" 
            id="monthPicker" 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="month-picker"
          />
        </div>
      </header>

      <main className="app-content">
        <Dashboard
          salary={salary}
          totalExpenses={totalMonthlyExpenses}
          savings={monthlySavings}
          totalAccumulatedSavings={totalAccumulatedSavings}
          selectedMonth={selectedMonth}
        />

        <div className="main-grid">
          <div className="left-panel">
            <ExpenseForm
              onAddExpense={handleAddExpense}
              salary={salary}
              setSalary={setSalary}
              startingCapital={startingCapital}
              setStartingCapital={setStartingCapital}
              startMonth={startMonth}
              setStartMonth={setStartMonth}
              selectedMonth={selectedMonth}
            />
            <CsvControls
              expenses={expenses}
              setExpenses={setExpenses}
              salary={salary}
              setSalary={setSalary}
              startingCapital={startingCapital}
              setStartingCapital={setStartingCapital}
              startMonth={startMonth}
              setStartMonth={setStartMonth}
            />
          </div>
          <div className="right-panel">
            <ExpenseTable
              expenses={filteredExpenses}
              onDeleteExpense={handleDeleteExpense}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
