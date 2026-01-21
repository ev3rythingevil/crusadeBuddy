import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import DataSelector from './components/DataSelector';
import DataList from './components/DataList';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [savedData, setSavedData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/data`);
      setSavedData(response.data.data);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveData = async (selectedOptions) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/data`, { selectedOptions });
      setSavedData([...savedData, response.data.data]);
      setError(null);
    } catch (err) {
      setError('Failed to save data');
      console.error(err);
    }
  };

  const handleDeleteData = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/data/${id}`);
      setSavedData(savedData.filter(item => item.id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete data');
      console.error(err);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>CrusadeBuddy</h1>
        <p>Select options and save your preferences</p>
      </header>

      <main className="App-main">
        {error && <div className="error-message">{error}</div>}
        
        <DataSelector onSave={handleSaveData} />
        
        {loading ? (
          <p>Loading...</p>
        ) : (
          <DataList data={savedData} onDelete={handleDeleteData} />
        )}
      </main>
    </div>
  );
}

export default App;
