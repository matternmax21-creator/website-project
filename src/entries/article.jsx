import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/global.css';
import Article from '../pages/Article.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Article />
  </StrictMode>
);
