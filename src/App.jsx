import React, { useState } from 'react';
// IMPORT THE COMPONENTS HERE
import Card from './Card';
import Button from './Button';
import InputField from './InputField';

const App = () => {
  // State Management
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Mock Authentication Logic
  const handleLogin = (e) => {
    e.preventDefault(); // Stop page refresh per requirements
    setError('');

    // Hardcoded credentials for the prototype
    const mockUser = { email: 'dev@skyline.com', pass: 'react123' };

    if (email === mockUser.email && password === mockUser.pass) {
      setIsLoggedIn(true);
    } else {
      setError('Invalid credentials. Try dev@skyline.com / react123');
    }
  };

  // Conditional Rendering: The "Welcome" Dashboard
  if (isLoggedIn) {
    return (
      <Card>
        <h1 style={{ textAlign: 'center', color: '#28a745' }}>Welcome Back!</h1>
        <p style={{ textAlign: 'center' }}>You have successfully accessed the SkyLine Gateway.</p>
        <Button onClick={() => setIsLoggedIn(false)}>Logout</Button>
      </Card>
    );
  }

  // Conditional Rendering: The Login Form
  return (
    <Card>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>SkyLine Analytics</h2>
      <form onSubmit={handleLogin}>
        <InputField 
          label="Email" 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          error={error ? " " : ""} // Passing simple error flag for styling
        />
        
        <InputField 
          label="Password" 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        
        <Button type="submit">Log In</Button>
      </form>
    </Card>
  );
};

export default App;