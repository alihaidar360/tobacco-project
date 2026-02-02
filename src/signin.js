import React, { useState } from 'react';

function Auth() {
  const [isLogin, setIsLogin] = useState(true); // Toggle between login and sign-up
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Email and password are required.');
      return;
    }

    if (!isLogin) {
      if (!formData.name) {
        setError('Name is required for sign-up.');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      // Mock sign-up: Store in localStorage
      localStorage.setItem('user', JSON.stringify({ name: formData.name, email: formData.email }));
      alert('Sign-up successful! You can now log in.');
      setIsLogin(true); // Switch to login after sign-up
    } else {
      // Mock login: Check localStorage
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (storedUser && storedUser.email === formData.email && formData.password === 'password') { // Mock password check
        alert('Login successful!');
        // Redirect or update app state (e.g., set user in context)
        window.location.href = '/'; // Simple redirect to home
      } else {
        setError('Invalid email or password.');
      }
    }
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      backgroundColor: '#fff'
    }}>
      <h2>{isLogin ? 'Login' : 'Sign Up'} to Tobacco E-Commerce</h2>
      
      {/* Toggle Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <button 
          onClick={() => setIsLogin(true)} 
          style={{
            padding: '10px 20px',
            backgroundColor: isLogin ? '#007bff' : '#f8f9fa',
            color: isLogin ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px 0 0 4px',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
        <button 
          onClick={() => setIsLogin(false)} 
          style={{
            padding: '10px 20px',
            backgroundColor: !isLogin ? '#007bff' : '#f8f9fa',
            color: !isLogin ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '0 4px 4px 0',
            cursor: 'pointer'
          }}
        >
          Sign Up
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div style={{ marginBottom: '15px' }}>
            <label>Name:</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }} 
            />
          </div>
        )}
        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }} 
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label>
          <input 
            type="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
            style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }} 
          />
        </div>
        {!isLogin && (
          <div style={{ marginBottom: '15px' }}>
            <label>Confirm Password:</label>
            <input 
              type="password" 
              name="confirmPassword" 
              value={formData.confirmPassword} 
              onChange={handleChange} 
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }} 
            />
          </div>
        )}
        {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
        <button 
          type="submit" 
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
}

export default Auth;