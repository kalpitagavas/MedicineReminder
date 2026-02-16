import React, { useState, useEffect } from 'react';
import { subscribeUser } from './subscribe';

function App() {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');
  
  // REPLACE THIS with the ID you see in your Browser Console after clicking Setup
  const [userId, setUserId] = useState('69930b99f8a48b822918a10e'); 

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  }, []);

  const saveMedicine = async (e) => {
    e.preventDefault();
    await fetch('https://big-shirts-begin.loca.lt/api/medicines/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, name, dosage, time })
    });
    alert("Medicine Scheduled!");
  };

  
  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h2>💊 Med Reminder</h2>
      
      <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <p><strong>Step 1:</strong> Start the system</p>
        <button onClick={subscribeUser}>Enable Notifications</button>
      </div>

      <form onSubmit={saveMedicine} style={{ display: 'flex', flexDirection: 'column', gap: '15px', border: '1px solid #ddd', padding: '15px' }}>
        <p><strong>Step 2:</strong> Add your pill</p>
        <input placeholder="Medicine Name" onChange={e => setName(e.target.value)} required />
        <input placeholder="Dosage (e.g. 1 pill)" onChange={e => setDosage(e.target.value)} />
        <input type="time" onChange={e => setTime(e.target.value)} required />
        <button type="submit" style={{ background: '#007bff', color: 'white', border: 'none', padding: '10px' }}>
          Save Reminder
        </button>
      </form>
    </div>
  );
}

export default App;