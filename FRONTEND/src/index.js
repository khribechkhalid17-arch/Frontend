import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import webReport from './webreport';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Pour mesurer les performances de l'application, passez une fonction
// pour logger les résultats (par exemple : webReport(console.log))
// ou envoyer les données vers un service d'analytics. Voir : https://bit.ly/CRA-vitals
webReport();
