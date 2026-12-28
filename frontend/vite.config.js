import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Plugins extend Vite: `react()` enables JSX, `tailwindcss()` generates the CSS classes.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // strictPort: fail instead of silently switching to 5174.
  // Node's CORS only allows http://localhost:5173, so another port would break requests.
  server: { port: 5173, strictPort: true },
});