
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/customers')
      .then(res => setCustomers(res.data));
  }, []);

  const addCustomer = () => {
    axios.post('http://localhost:5000/api/customers', { name })
      .then(res => setCustomers([...customers, res.data]));
  };

  return (
    <div>
      <h1>CRM Dashboard</h1>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button onClick={addCustomer}>Add Customer</button>
      <ul>
        {customers.map(c => <li key={c._id}>{c.name}</li>)}
      </ul>
    </div>
  );
}

export default App;
