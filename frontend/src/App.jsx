import { Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header.jsx';
import Landing from './pages/Landing.jsx';
import Editor from './pages/Editor.jsx';
import ScriptToVideo from './pages/ScriptToVideo.jsx';

// Layout route: wraps its child routes with the old header, via <Outlet />.
// The landing page has its own navbar, so it sits outside this layout.
function AppLayout() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AppLayout />}>
        <Route path="/editor/:id" element={<Editor />} />
        <Route path="/script-to-video" element={<ScriptToVideo />} />
        <Route path="*" element={<p className="text-slate-400">Page not found.</p>} />
      </Route>
    </Routes>
  );
}
