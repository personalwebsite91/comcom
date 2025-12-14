import React from 'react';
import { INDIAN_COMMUNITIES } from '../constants';
import { Community } from '../types';
import { Users, MapPin, ExternalLink } from 'lucide-react';

interface CommunityGridProps {
  onSelectCommunity: (community: Community) => void;
}

export const CommunityGrid: React.FC<CommunityGridProps> = ({ onSelectCommunity }) => {
  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">Discover Communities</h2>
            <p className="text-slate-500 text-lg">Join India's most vibrant professional and hobbyist networks.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Filter by City</button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Trending</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {INDIAN_COMMUNITIES.map((community, index) => (
          <div 
            key={community.id}
            onClick={() => onSelectCommunity(community)}
            className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full"
          >
            <div className="relative h-48 overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
               <img 
                 src={community.imageUrl} 
                 alt={community.name} 
                 className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
               />
               <span className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md text-blue-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                 {community.category}
               </span>
               {index === 0 && (
                   <span className="absolute top-4 left-4 z-20 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
                       JOINED
                   </span>
               )}
               <div className="absolute bottom-4 left-4 z-20 text-white">
                   <h3 className="font-bold text-lg leading-tight shadow-black drop-shadow-sm group-hover:text-blue-100 transition-colors">{community.name}</h3>
               </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-sm text-slate-600 mb-4 line-clamp-2 leading-relaxed">{community.description}</p>
              
              <div className="mt-auto space-y-3">
                <div className="flex items-center text-xs text-slate-500 font-medium">
                    <MapPin size={14} className="mr-1.5 text-slate-400" />
                    {community.location}
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <Users size={14} className="text-slate-400" />
                        {community.members > 1000 ? `${(community.members/1000).toFixed(1)}k Members` : community.members}
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 p-1 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink size={16} />
                    </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
