import { useState, useEffect } from 'react';
import Table from './components/Table';
import Register from './components/Register'

const App = () => {
  const [name, setName] = useState('Name'); 

  useEffect(() => {
    console.log('name changed to:', name);
  }, [name]);

  return (
    <div>
      <Register />
      <br />
      <br />
      <Table />
      <h1>{name}</h1>
      <button onClick={() => setName('Devika')}>Change Name</button>
    </div>
  );
};

export default App;
