import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/global.css';
import Contact from '../pages/Contact.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Contact />
  </StrictMode>
);
