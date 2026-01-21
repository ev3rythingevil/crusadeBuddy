import React from 'react';
import './DataList.css';

function DataList({ data, onDelete }) {
  if (data.length === 0) {
    return (
      <div className="data-list">
        <div className="empty-state">
          <p>No saved data yet. Select options and save to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="data-list">
      <h2>Saved Data</h2>
      <div className="list-container">
        {data.map(item => (
          <div key={item.id} className="data-item">
            <div className="item-content">
              <h3>Entry #{item.id}</h3>
              <div className="options-display">
                {item.selectedOptions.map(option => (
                  <span key={option.id} className="option-tag">
                    {option.label}
                  </span>
                ))}
              </div>
              <p className="item-date">
                Saved: {new Date(item.createdAt).toLocaleString()}
              </p>
            </div>
            <button
              className="delete-button"
              onClick={() => onDelete(item.id)}
              title="Delete this entry"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DataList;
