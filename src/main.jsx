// Global styles load first so component stylesheets can build on them.
import './styles/fonts.css';
import './styles/global.css';
import './styles/animations.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Scroll-reveal styles only hide content once this class is present,
// so if scripting fails, everything stays visible.
document.documentElement.classList.add('js-reveal');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
