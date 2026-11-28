import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Apply saved or system-preferred Light/Dark theme synchronously before initial paint
// (done here instead of an inline HTML script to keep strict `script-src 'self'` CSP intact)
(function applyInitialTheme() {
  try {
    const saved = localStorage.getItem('aria_leon_theme');
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const isDark = saved === 'dark' || (saved !== 'light' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0B0C10' : '#F5F5F7');
    }
  } catch {
    // Fallback to light mode
  }
})();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
