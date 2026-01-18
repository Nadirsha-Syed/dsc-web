import React, { useEffect, useState } from 'react';

const EventsList = ({ currentUser }) => {
  const [events, setEvents] = useState([]);

  const fetchEvents = () => {
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(data => setEvents(data));
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleRegister = async (eventId) => {
    const res = await fetch(`http://localhost:5000/api/events/${eventId}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: currentUser._id }),
    });
    if (res.ok) { alert("Registered!"); window.location.reload(); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete event?")) {
      await fetch(`http://localhost:5000/api/events/${id}`, { method: 'DELETE' });
      window.location.reload();
    }
  };

  return (
    <div className="px-6">
      <h3 className="text-xl font-bold text-white mb-6">Upcoming Events</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map(event => (
          <div key={event._id} className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl hover:border-blue-500/50 transition-all">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-lg">
              {new Date(event.date).toLocaleDateString()}
            </span>
            <h4 className="text-xl font-bold text-white mt-4">{event.title}</h4>
            <p className="text-slate-400 text-sm mt-2 mb-6">{event.description}</p>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => handleRegister(event._id)}
                disabled={event.attendees?.includes(currentUser._id)}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 py-2.5 rounded-xl font-bold transition-all"
              >
                {event.attendees?.includes(currentUser._id) ? "Registered ✓" : "Register Now"}
              </button>
              {currentUser.role === 'admin' && (
                <button onClick={() => handleDelete(event._id)} className="text-slate-500 text-xs hover:text-red-400 mt-2">Delete Event</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsList;