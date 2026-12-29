import { NavLink, Link } from 'react-router-dom';
import { useBackendStatus } from '../hooks/useBackendStatus.js';

const dot = { checking: 'bg-yellow-400 animate-pulse', connected: 'bg-green-400', error: 'bg-red-500' };
const link = ({ isActive }) =>
  `rounded-lg px-3 py-1.5 text-sm ${isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`;

export default function Header() {
  const { status } = useBackendStatus();
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-brand-500 to-accent text-lg font-black">V</span>
          <span className="text-xl font-bold tracking-tight">Vevo</span>
        </Link>
        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/script-to-video" className={link}>Script to Video</NavLink>
        </nav>
        <div className="flex items-center gap-2 text-xs text-slate-400" title="Node backend status">
          <span className={`h-2.5 w-2.5 rounded-full ${dot[status]}`} />
          {status === 'connected' ? 'Backend connected' : status === 'error' ? 'Backend offline' : 'Checking...'}
        </div>
      </div>
    </header>
  );
}