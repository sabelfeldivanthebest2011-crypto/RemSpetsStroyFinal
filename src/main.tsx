import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress benign platform WebSocket/HMR errors in development environment
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason?.message || String(event.reason);
    if (reason && (reason.includes('WebSocket') || reason.includes('websocket') || reason.includes('HMR') || reason.includes('connection'))) {
      event.preventDefault();
      console.debug('Benign environment WebSocket rejection suppressed:', reason);
    }
  });

  window.addEventListener('error', (event) => {
    const msg = event.message;
    if (msg && (msg.includes('WebSocket') || msg.includes('websocket') || msg.includes('HMR') || msg.includes('connection'))) {
      event.preventDefault();
      console.debug('Benign environment WebSocket error suppressed:', msg);
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

