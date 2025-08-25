import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Grid } from '@mui/material';
import MainLayout from './components/Layout/MainLayout';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';


const theme = createTheme({
  palette: {
    primary: { main: '#4fc3f7' },
    background: { default: '#f8f9fa' },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
          borderRadius: 8,
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
      <MainLayout>
        <Routes>
            <Route path="../pages/HomePage.jsx" element={<HomePage />} />
          </Routes>
      </MainLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
