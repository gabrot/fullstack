import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import App from './App';
import PatientListPage from './pages/PatientListPage';
import PatientPage from './pages/PatientPage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
      </nav>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<PatientListPage />} />
          <Route path="patients/:id" element={<PatientPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
