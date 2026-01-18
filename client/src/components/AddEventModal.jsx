import React, { useState } from 'react';

const AddEventModal = ({ isOpen, onClose, onEventAdded, currentUser }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...formData, 
          adminEmail: currentUser.email 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("🚀 Event Published Successfully!");
        onEventAdded();
        onClose();
      } else {
        alert(`Error: ${data.message}`);
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Failed to connect to server.");
    }
  };

  return (
    // Updated overlay: Darker with a stronger blur to focus on the modal
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-fade-in">
      
      {/* THE FIX: Added 'glass-card' and 'ring-1 ring-white/20'.
         This creates the sharp edge that prevents it from mixing with the background.
      */}
      <div className="glass-card w-full max-w-lg p-8 shadow-2xl ring-1 ring-white/20 relative overflow-hidden">
        
        {/* Subtle top-light effect */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Create Club Event</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Admin Portal</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-slate-500 hover:text-white transition-colors text-3xl leading-none"
          >
            &times;
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Event Title</label>
            <input 
              type="text" required
              placeholder="e.g. Data Science Workshop"
              className="input-field" // Uses our custom CSS class
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Description</label>
            <textarea 
              required
              placeholder="What should members expect from this session?"
              className="input-field h-32 resize-none" // Uses our custom CSS class
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Date</label>
              <input 
                type="date" required
                className="input-field text-slate-400 focus:text-white"
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Venue/Location</label>
              <input 
                type="text" required
                placeholder="Lab 302 / Virtual"
                className="input-field"
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              className="btn-primary w-full text-lg py-4" // Uses our custom CSS class
            >
              Post to Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventModal;