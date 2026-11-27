import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles first so component styles can override them.
import './styles/tokens.css';
import './styles/global.css';
import { LanguageProvider } from './i18n/LanguageContext';
import { App } from './App';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

createRoot(container).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
