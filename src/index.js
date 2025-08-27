import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// ✅ Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// ✅ App component
import App from './App';

// ✅ Firebase
import app from './firebase';
console.log('Firebase initialized:', app.name);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
