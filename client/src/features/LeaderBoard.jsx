import React, { useEffect, useState } from 'react';

const Leaderboard = () => {
  const [topUsers, setTopUsers] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/leaderboard')
      .then(res => res.json())
      .then(data => setTopUsers(data));
  }, []);

  return (
    <div className="px-6">
      <div className="flex items-center gap-3 mb-8">
        <h3 className="text-2xl font-bold text-white tracking-tight">Top Contributors</h3>
        <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-bold px-2 py-1 rounded border border-yellow-500/20 uppercase">Season 1</span>
      </div>

      <div className="glass-card overflow-hidden ring-1 ring-white/10">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4 text-right">Events Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {topUsers.map((user) => (
              <tr key={user._id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <span className={`
                    w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                    ${user.rank === 1 ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 
                      user.rank === 2 ? 'bg-slate-300 text-black' : 
                      user.rank === 3 ? 'bg-orange-400 text-black' : 'text-slate-500'}
                  `}>
                    {user.rank}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={user.picture} alt="" className="w-8 h-8 rounded-lg ring-1 ring-white/10" referrerPolicy="no-referrer" />
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{user.name}</p>
                      <p className="text-[10px] text-slate-500 truncate max-w-[150px]">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-blue-400 font-mono font-bold">{user.count}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;