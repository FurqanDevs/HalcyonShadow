import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/index.css';
import Layout from '../components/Layout';
import AboutPage from '../pages/AboutPage';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="about">
      <AboutPage />
    </Layout>
  </React.StrictMode>
);
