import React, { useState } from 'react';
import './DataSelector.css';

const AVAILABLE_OPTIONS = [
  { id: 1, label: 'Option A', value: 'option_a' },
  { id: 2, label: 'Option B', value: 'option_b' },
  { id: 3, label: 'Option C', value: 'option_c' },
  { id: 4, label: 'Option D', value: 'option_d' },
  { id: 5, label: 'Option E', value: 'option_e' },
];

function DataSelector({ onSave }) {
  const [selected, setSelected] = useState([]);

  const handleToggle = (option) => {
    setSelected(prev => {
      const isSelected = prev.some(item => item.id === option.id);
      if (isSelected) {
        return prev.filter(item => item.id !== option.id);
      } else {
        return [...prev, option];
      }
    });
  };

  const handleSubmit = () => {
    if (selected.length === 0) {
      alert('Please select at least one option');
      return;
    }
    onSave(selected);
    setSelected([]);
  };

  return (
    <div className="data-selector">
      <div className="selector-card">
        <h2>Select Your Preferences</h2>
        
        <div className="options-grid">
          {AVAILABLE_OPTIONS.map(option => (
            <label key={option.id} className="option-label">
              <input
                type="checkbox"
                checked={selected.some(item => item.id === option.id)}
                onChange={() => handleToggle(option)}
              />
              <span className="option-text">{option.label}</span>
            </label>
          ))}
        </div>

        <div className="selected-count">
          Selected: {selected.length} option{selected.length !== 1 ? 's' : ''}
        </div>

        <button 
          className="save-button"
          onClick={handleSubmit}
          disabled={selected.length === 0}
        >
          Save Selection
        </button>
      </div>
    </div>
  );
}

export default DataSelector;
