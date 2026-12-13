import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../popup/App.tsx';
import '../popup/style.css';
import { applyDocumentLanguage } from '@/entrypoints/utils/i18n.ts';

applyDocumentLanguage(document);
document.documentElement.classList.add('full-page');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
