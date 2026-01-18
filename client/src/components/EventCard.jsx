import React from 'react';

const EventCard = ({ event, onRegister, onDelete, isAdmin, isRegistered }) => {
  return (
    <div className="glass-card p-6 flex flex-col h-full hover:border-blue-500/50 transition-colors group">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full">
          {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
        <span className="text-slate-500 text-xs font-medium">👥 {event.attendees?.length || 0}</span>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
        {event.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed flex-grow mb-6">
        {event.description}
      </p>

      <div className="mt-auto space-y-3">
        <button 
          onClick={() => onRegister(event._id)}
          disabled={isRegistered}
          className={`w-full py-3 rounded-xl font-bold transition-all ${
            isRegistered ? "bg-slate-700 text-slate-500 cursor-not-allowed" : "btn-primary"
          }`}
        >
          {isRegistered ? "Registered ✓" : "Secure My Spot"}
        </button>

        {isAdmin && (
          <button 
            onClick={() => onDelete(event._id)}
            className="w-full text-slate-500 hover:text-red-400 text-xs transition-colors"
          >
            Remove Event
          </button>
        )}
      </div>
    </div>
  );
};

export default EventCard;