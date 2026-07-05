import React, { useState, useRef } from 'react';

const EXPENSE_CATEGORIES = [
  { value: '', label: 'Select a category...', icon: '', placeholder: 'e.g. Monthly rent' },
  { value: 'Housing', label: '🏠 Housing / Rent', icon: '🏠', placeholder: 'e.g. Monthly rent' },
  { value: 'Mortgage', label: '🏡 Mortgage', icon: '🏡', placeholder: 'e.g. Home mortgage' },
  { value: 'Utilities', label: '💡 Utilities', icon: '💡', placeholder: 'e.g. Electric bill' },
  { value: 'Internet & Phone', label: '📱 Internet & Phone', icon: '📱', placeholder: 'e.g. Mobile plan' },
  { value: 'Groceries', label: '🛒 Groceries', icon: '🛒', placeholder: 'e.g. Weekly shop' },
  { value: 'Dining Out', label: '🍽️ Dining Out', icon: '🍽️', placeholder: 'e.g. Friday dinners' },
  { value: 'Transport', label: '🚗 Transport / Fuel', icon: '🚗', placeholder: 'e.g. Petrol' },
  { value: 'Public Transit', label: '🚇 Public Transit', icon: '🚇', placeholder: 'e.g. Train pass' },
  { value: 'Insurance', label: '🛡️ Insurance', icon: '🛡️', placeholder: 'e.g. Car insurance' },
  { value: 'Healthcare', label: '🏥 Healthcare', icon: '🏥', placeholder: 'e.g. Dentist visits' },
  { value: 'Subscriptions', label: '📺 Subscriptions', icon: '📺', placeholder: 'e.g. Netflix' },
  { value: 'Gym & Fitness', label: '🏋️ Gym & Fitness', icon: '🏋️', placeholder: 'e.g. Gym membership' },
  { value: 'Entertainment', label: '🎮 Entertainment', icon: '🎮', placeholder: 'e.g. Gaming' },
  { value: 'Shopping', label: '🛍️ Shopping', icon: '🛍️', placeholder: 'e.g. Clothes' },
  { value: 'Education', label: '📚 Education', icon: '📚', placeholder: 'e.g. Online course' },
  { value: 'Childcare', label: '👶 Childcare', icon: '👶', placeholder: 'e.g. Nursery fees' },
  { value: 'Pet Care', label: '🐾 Pet Care', icon: '🐾', placeholder: 'e.g. Dog food' },
  { value: 'Savings & Investments', label: '💰 Savings & Investments', icon: '💰', placeholder: 'e.g. ISA contribution' },
  { value: 'Debt Repayment', label: '💳 Debt Repayment', icon: '💳', placeholder: 'e.g. Credit card' },
  { value: 'Personal Care', label: '💅 Personal Care', icon: '💅', placeholder: 'e.g. Haircuts' },
  { value: 'Charity', label: '❤️ Charity / Donations', icon: '❤️', placeholder: 'e.g. Monthly donation' },
  { value: 'Custom', label: '✏️ Other', icon: '✏️', placeholder: 'e.g. Misc expense' },
];

export { EXPENSE_CATEGORIES };

const ExpenseForm = ({ 
  onAddExpense, 
  salary, 
  setSalary, 
  startingCapital, 
  setStartingCapital, 
  startMonth, 
  setStartMonth, 
  selectedMonth 
}) => {
  const [category, setCategory] = useState('');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('Monthly');
  const [attachment, setAttachment] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAttachment({
        name: file.name,
        type: file.type,
        size: file.size,
        dataUrl: reader.result
      });
    };
    reader.readAsDataURL(file);
  };

  const removeAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const selectedCat = EXPENSE_CATEGORIES.find(c => c.value === category);
  const namePlaceholder = selectedCat?.placeholder || 'e.g. Monthly rent';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category || !name || !amount) return;

    onAddExpense({
      id: crypto.randomUUID(),
      name,
      category,
      icon: selectedCat?.icon || '📝',
      amount: parseFloat(amount),
      frequency,
      attachment: attachment || null,
      startDate: selectedMonth
    });

    setCategory('');
    setName('');
    setAmount('');
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="form-container">
      <div className="setup-section">
        <h3>Model Setup</h3>
        <div className="setup-grid">
          <div className="input-group">
            <label>Monthly Salary (£): </label>
            <input 
              type="number" 
              value={salary} 
              onChange={(e) => setSalary(parseFloat(e.target.value) || 0)}
              placeholder="e.g. 5000"
            />
          </div>
          <div className="input-group">
            <label>Starting Capital (£): </label>
            <input 
              type="number" 
              value={startingCapital} 
              onChange={(e) => setStartingCapital(parseFloat(e.target.value) || 0)}
              placeholder="e.g. 1000"
            />
          </div>
          <div className="input-group">
            <label>Start Month: </label>
            <input 
              type="month" 
              value={startMonth} 
              onChange={(e) => setStartMonth(e.target.value)}
            />
          </div>
        </div>
      </div>

      <form className="expense-form" onSubmit={handleSubmit}>
        <h3>Add New Expense</h3>
        <div className="form-group">
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            {EXPENSE_CATEGORIES.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          <input 
            type="text" 
            placeholder={namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input 
            type="number" 
            placeholder="Amount" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
            <option value="Annual">Annual</option>
            <option value="One-time">One-time</option>
          </select>
          <div className="attachment-area">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx"
              style={{ display: 'none' }}
              id="expenseAttachment"
            />
            {!attachment ? (
              <label htmlFor="expenseAttachment" className="attachment-label">
                <span className="attachment-icon">📎</span>
                <span>Attach receipt or file <span className="attachment-hint">(optional)</span></span>
              </label>
            ) : (
              <div className="attachment-preview">
                <span className="attachment-file-icon">
                  {attachment.type?.startsWith('image/') ? '🖼️' : '📄'}
                </span>
                <span className="attachment-file-name">{attachment.name}</span>
                <span className="attachment-file-size">
                  {(attachment.size / 1024).toFixed(1)} KB
                </span>
                <button
                  type="button"
                  className="attachment-remove"
                  onClick={removeAttachment}
                  title="Remove attachment"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
          <button type="submit">Add</button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;

