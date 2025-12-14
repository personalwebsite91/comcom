import React from 'react';
import { Bell, Database, Lightbulb } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onOpenIncubator: () => void;
  onOpenNotifications: () => void;
  onOpenDataControl: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  onOpenIncubator, 
  onOpenNotifications, 
  onOpenDataControl 
}) => {
  return (
    <div className="flex flex-col h-full w-full bg-slate-50 relative overflow-hidden">
      {/* Top Header */}
      <header className="flex-none h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 z-20 shadow-sm">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-blue-700 tracking-tight">Community</h1>
        </div>
        
        <div className="flex items-center space-x-2 md:space-x-4">
          <button 
            onClick={onOpenIncubator}
            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors flex items-center gap-2"
            title="Incubator"
          >
            <Lightbulb size={20} />
            <span className="hidden md:inline text-sm font-medium">Incubator</span>
          </button>
          
          <button 
            onClick={onOpenNotifications}
            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors relative"
            title="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          
          <button 
            onClick={onOpenDataControl}
            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors flex items-center gap-2"
            title="Data Control"
          >
            <Database size={20} />
            <span className="hidden md:inline text-sm font-medium">Data Control</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-4 md:p-8 relative">
        {children}
      </main>
      
    </div>
  );
};
