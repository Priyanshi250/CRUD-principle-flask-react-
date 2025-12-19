import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App';
import './index.css';

// Get the root element where our app will be mounted
const rootElement = document.getElementById('root');

// Create a root for the app
const appRoot = createRoot(rootElement);

// Set up router configuration to avoid future warnings
const routerSettings = {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }
};

// Render the application
appRoot.render(
  <React.StrictMode>
    <BrowserRouter {...routerSettings}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
