import React, { useState } from 'react';
import { Users, ChevronRight } from 'lucide-react';

export const FloatingMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Hardcoded 'joined' communities for demo
  const myCommunities = [
    "Bangalore Startups",
    "Cricket Maniacs",
    "Desi Food Explorers"
  ];

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div 
        className={`mb-4 flex flex-col space-y-2 transition-all duration-300 origin-bottom-right ${
          isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="bg-white rounded-lg shadow-xl border border-slate-100 p-2 min-w-[200px]">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 py-2">Joined</h3>
          {myCommunities.map((name, idx) => (
            <button key={idx} className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors flex items-center justify-between group">
              {name}
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
          <div className="border-t border-slate-100 my-1"></div>
          <button className="w-full text-left px-3 py-2 text-xs text-blue-600 hover:underline font-medium">
            View All
          </button>
        </div>
      </div>

      <button className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg shadow-blue-600/30 transition-all transform hover:scale-105 flex items-center gap-2">
        <Users size={24} />
        <span className={`font-medium pr-2 overflow-hidden transition-all duration-300 ${isOpen ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0'}`}>
          My Communities
        </span>
      </button>
    </div>
  );
};
