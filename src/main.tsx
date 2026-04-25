import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// We grab the element and store it in a variable first
const container = document.getElementById('root');

// If the container exists, render the app. 
// If it doesn't, we log an error instead of crashing the whole process.
if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  console.error("Critical Error: Could not find the 'root' element in index.html. Make sure <div id='root'></div> exists!");
}