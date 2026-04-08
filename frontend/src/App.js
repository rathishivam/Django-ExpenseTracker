import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('login');

  useEffect(() => {
    if (token) {
      setView('dashboard');
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setView('login');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ mt: 4 }}>
        {view === 'login' && (
          <div>
            <Login setToken={setToken} />
            <button onClick={() => setView('signup')}>Go to Signup</button>
          </div>
        )}
        {view === 'signup' && (
          <div>
            <Signup setToken={setToken} />
            <button onClick={() => setView('login')}>Go to Login</button>
          </div>
        )}
        {view === 'dashboard' && (
          <Dashboard token={token} onLogout={handleLogout} />
        )}
      </Container>
    </ThemeProvider>
  );
}

export default App;
