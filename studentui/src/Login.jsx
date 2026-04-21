import React, { useState } from 'react';

const LoginPage = () => {
  // State for form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  // Handle form submission
  const login = (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    console.log('Login Details:', { email, password });
    // Add authentication logic here (e.g., calling an API)
  };

  return (
    <div style={styles.container}>
      <form onSubmit={login} style={styles.form}>
        <h2>Login</h2>
        <div style={styles.inputGroup}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
          />
          {emailError && <span style={styles.error}>{emailError}</span>}
        </div>
        <div style={styles.inputGroup}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
          />
        </div>
        <button type="submit" style={styles.button}>
          Log In
        </button>
      </form>
    </div>
  );
};

// Simple inline styles
const styles = {
  container: { display: 'flex', justifyContent: 'center', marginTop: '50px' },
  form: { border: '1px solid #ccc', padding: '20px', borderRadius: '8px', width: '300px' },
  inputGroup: { marginBottom: '15px', display: 'flex', flexDirection: 'column' },
  button: { width: '100%', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' },
  error: { color: 'red', fontSize: '0.85rem', marginTop: '6px' }
};

export default LoginPage;
