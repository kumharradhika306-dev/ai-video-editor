import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Home />
      </main>
    </div>
  );
}