import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/index.css';
import Layout from '../components/Layout';
import HomePage from '../pages/HomePage';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="home">
      <HomePage />
    </Layout>
  </React.StrictMode>
);
