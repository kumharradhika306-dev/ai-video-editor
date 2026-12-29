import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import './index.css';
import App from './App.jsx';
import { ToastProvider } from './components/ui/Toast.jsx';

// MotionConfig reducedMotion="user": framer-motion animations are turned down
// automatically for people who enabled "reduce motion" in their OS.
// ToastProvider makes useToast() available everywhere.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <App />
        </ToastProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
