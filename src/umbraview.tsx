import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import UmbraViewPage from './pages/UmbraView';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UmbraViewPage />
  </StrictMode>,
);
