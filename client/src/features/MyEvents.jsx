import React, { useEffect, useState } from 'react';

const MyEvents = ({ userId }) => {
  const [myEvents, setMyEvents] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/users/${userId}/my-events`)
      .then(res => res.json())
      .then(data => setMyEvents(data));
  }, [userId]);

  if (myEvents.length === 0) return null;

  return (
    <div className="px-6">
      <h3 className="text-xl font-bold text-green-400 mb-6">Your Schedule</h3>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {myEvents.map(event => (
          <div key={event._id} className="min-w-[300px] bg-slate-800/60 border-l-4 border-green-500 p-5 rounded-r-2xl">
            <h4 className="font-bold text-white truncate">{event.title}</h4>
            <p className="text-slate-400 text-xs mt-1">📍 {event.location}</p>
            <p className="text-blue-400 text-xs font-bold mt-2 uppercase tracking-tighter">
              {new Date(event.date).toDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyEvents;