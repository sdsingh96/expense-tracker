import React, { useState } from 'react';

const ExpenseTable = ({ expenses, onDeleteExpense }) => {
  const [previewImage, setPreviewImage] = useState(null);

  if (expenses.length === 0) {
    return <p className="empty-state">No expenses added yet. Start modeling!</p>;
  }

  const renderAttachment = (attachment) => {
    if (!attachment) return <span className="no-attachment">—</span>;

    if (attachment.type?.startsWith('image/')) {
      return (
        <button
          className="attachment-thumb-btn"
          onClick={() => setPreviewImage(attachment)}
          title="Click to preview"
        >
          <img
            src={attachment.dataUrl}
            alt={attachment.name}
            className="attachment-thumb"
          />
        </button>
      );
    }

    return (
      <a
        href={attachment.dataUrl}
        download={attachment.name}
        className="attachment-link"
        title={attachment.name}
      >
        📄 {attachment.name.length > 15
          ? attachment.name.slice(0, 12) + '...'
          : attachment.name}
      </a>
    );
  };

  return (
    <>
      <div className="table-container">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Expense Name</th>
              <th>Amount</th>
              <th>Frequency</th>
              <th>Attachment</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>
                  <span className="category-badge">
                    <span className="category-icon">{expense.icon || '📝'}</span>
                    {expense.category || 'Uncategorized'}
                  </span>
                </td>
                <td>{expense.name}</td>
                <td>£{expense.amount.toFixed(2)}</td>
                <td><span className={`badge ${expense.frequency.toLowerCase()}`}>{expense.frequency}</span></td>
                <td>{renderAttachment(expense.attachment)}</td>
                <td>
                  <button 
                    className="delete-btn" 
                    onClick={() => onDeleteExpense(expense.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {previewImage && (
        <div className="image-overlay" onClick={() => setPreviewImage(null)}>
          <div className="image-overlay-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="image-overlay-close"
              onClick={() => setPreviewImage(null)}
            >
              ✕
            </button>
            <img src={previewImage.dataUrl} alt={previewImage.name} />
            <p className="image-overlay-name">{previewImage.name}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default ExpenseTable;


