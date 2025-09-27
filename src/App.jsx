import React, { useState } from 'react';

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');
  
    if (!name) return setMessage('Name is required');
    if (!/\S+@\S+\.\S+/.test(email)) return setMessage('Invalid email ');
    if (!/^\d{10}$/.test(phone)) return setMessage('Invalid Number');

    const newContact = { name, email, phone };
    setContacts([...contacts, newContact]);

    setMessage('Contact added successfully');
    setName(''); setEmail(''); setPhone('');
  };

  return (
    <div>
      <h2>Contact Manager</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br/>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br/>
        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        /><br/><br/>
        <button type="submit">Add Contact</button>
      </form>
      {message && <p>{message}</p>}

      <h2>Contacts List</h2>
      <ul>
        {contacts.map((c, i) => (
          <li key={i}>
            {c.name} / {c.email} / {c.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
