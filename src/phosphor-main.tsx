import React from 'react';
import ReactDOM from 'react-dom/client';
import { PhosphorPage } from './pages/PhosphorPage';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PhosphorPage />
  </React.StrictMode>,
);
