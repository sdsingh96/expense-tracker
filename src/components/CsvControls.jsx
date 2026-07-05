import React, { useRef } from 'react';
import Papa from 'papaparse';
import { EXPENSE_CATEGORIES } from './ExpenseForm';

const CsvControls = ({ 
  expenses, 
  setExpenses, 
  salary, 
  setSalary,
  startingCapital,
  setStartingCapital,
  startMonth,
  setStartMonth
}) => {
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const data = [
      { Type: 'Salary', Name: 'Model Setup', Category: '', Amount: salary, Frequency: 'Monthly', StartDate: startMonth, StartingCapital: startingCapital },
      ...expenses.map(exp => ({
        Type: 'Expense',
        Name: exp.name,
        Category: exp.category || '',
        Amount: exp.amount,
        Frequency: exp.frequency,
        StartDate: exp.startDate || ''
      }))
    ];

    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'expense_model.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function(results) {
        const importedExpenses = [];
        let importedSalary = 0;
        let importedCapital = 0;
        let importedStartMonth = '';

        results.data.forEach(row => {
          if (row.Type === 'Salary') {
            importedSalary = parseFloat(row.Amount) || 0;
            if (row.StartingCapital !== undefined) {
              importedCapital = parseFloat(row.StartingCapital) || 0;
            }
            if (row.StartDate) {
              importedStartMonth = row.StartDate;
            }
          } else if (row.Type === 'Expense') {
            const category = row.Category || 'Custom';
            const cat = EXPENSE_CATEGORIES.find(c => c.value === category);
            importedExpenses.push({
              id: crypto.randomUUID(),
              name: row.Name,
              category: category,
              icon: cat?.icon || '📝',
              amount: parseFloat(row.Amount) || 0,
              frequency: row.Frequency || 'Monthly',
              startDate: row.StartDate || ''
            });
          }
        });

        setSalary(importedSalary);
        if (importedStartMonth) setStartMonth(importedStartMonth);
        if (importedCapital) setStartingCapital(importedCapital);
        setExpenses(importedExpenses);
        
        // Reset file input
        if(fileInputRef.current) {
           fileInputRef.current.value = "";
        }
      }
    });
  };

  return (
    <div className="csv-controls">
      <button onClick={handleExport} className="btn-export">Export to CSV</button>
      <input 
        type="file" 
        accept=".csv" 
        ref={fileInputRef}
        onChange={handleImport}
        style={{ display: 'none' }}
        id="csvUpload"
      />
      <label htmlFor="csvUpload" className="btn-import">Import CSV</label>
    </div>
  );
};

export default CsvControls;
