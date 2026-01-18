import React, { useState } from 'react';
import Login from './components/Login';
import AddEventModal from './components/AddEventModal';
import MyEvents from './features/MyEvents';
import EventsList from './features/EventsList';
import Leaderboard from './features/Leaderboard';

function App() {
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!user) return <Login onLoginSuccess={setUser} />;

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-blue-500/30">
      {/* Premium Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold shadow-lg shadow-blue-500/20">DS</div>
            <h1 className="text-xl font-bold tracking-tight text-gradient">SRU Data Club</h1>
          </div>
          <div className="flex items-center gap-4">
            <img src={user.picture} className="w-8 h-8 rounded-full ring-1 ring-white/20" alt="" referrerPolicy="no-referrer" />
            <button onClick={() => setUser(null)} className="text-slate-400 hover:text-white text-sm transition-colors">Logout</button>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="max-w-7xl mx-auto pt-16 pb-12 px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-12">
          <div>
            <h2 className="text-5xl font-black text-white tracking-tighter">Welcome, {user.name.split(' ')[0]}</h2>
            <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.3em] mt-3">{user.role} Member • Active Session</p>
          </div>
          {user.role === 'admin' && (
            <button onClick={() => setIsModalOpen(true)} className="btn-primary">
              <span className="text-xl">+</span> Create New Event
            </button>
          )}
        </div>
      </header>

      {/* Main Dashboard Grid */}
      <main className="max-w-7xl mx-auto py-8 px-6 space-y-20">
        <section className="animate-fade-in">
          <MyEvents userId={user._id} />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          {/* Main Feed (Left) */}
          <div className="lg:col-span-2 space-y-8 animate-fade-in [animation-delay:200ms]">
            <EventsList currentUser={user} />
          </div>

          {/* Leaderboard (Right) */}
          <aside className="lg:col-span-1 animate-fade-in [animation-delay:400ms]">
            <Leaderboard />
          </aside>
        </div>
      </main>

      <AddEventModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onEventAdded={() => window.location.reload()} 
        currentUser={user} 
      />

      <footer className="py-20 text-center text-slate-600 text-[10px] tracking-[0.4em] uppercase">
        © 2026 SR UNIVERSITY • DATA SCIENCE COMMUNITY
      </footer>
    </div>
  );
}

export default App;