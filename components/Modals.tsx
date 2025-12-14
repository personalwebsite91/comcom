import React, { useState, useEffect } from 'react';
import { X, Lightbulb, Bell, Database, RefreshCw, ArrowRight } from 'lucide-react';
import { generateIncubatorIdea, expandIncubatorIdea } from '../services/geminiService';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const BaseModal: React.FC<ModalProps> = ({ isOpen, onClose, title, icon, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-scaleUp flex flex-col max-h-[85vh]">
        <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-4 flex justify-between items-center flex-none">
           <div className="flex items-center gap-2 text-white font-bold text-lg">
             {icon} {title}
           </div>
           <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
             <X size={24} />
           </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

export const IncubatorModal: React.FC<{isOpen: boolean, onClose: () => void}> = (props) => {
  const [idea, setIdea] = useState("Loading innovative ideas...");
  const [details, setDetails] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [expanding, setExpanding] = useState(false);

  const fetchIdea = async () => {
    setLoading(true);
    setDetails(null);
    const newIdea = await generateIncubatorIdea();
    setIdea(newIdea);
    setLoading(false);
  };

  const handleExpand = async () => {
    setExpanding(true);
    const result = await expandIncubatorIdea(idea);
    setDetails(result);
    setExpanding(false);
  };

  useEffect(() => {
    if (props.isOpen && !idea.startsWith("A")) fetchIdea();
  }, [props.isOpen]);

  return (
    <BaseModal {...props} title="Bharat Startup Incubator" icon={<Lightbulb />}>
      <div className="text-center space-y-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-slate-800 font-medium text-lg relative shadow-sm">
           <span className="absolute -top-3 -left-2 text-4xl text-amber-400">❝</span>
           {idea}
           <span className="absolute -bottom-6 -right-2 text-4xl text-amber-400 opacity-50">❞</span>
        </div>
        
        <div className="flex gap-3 justify-center">
            <button 
            onClick={fetchIdea} 
            disabled={loading || expanding}
            className="flex items-center justify-center gap-2 bg-slate-100 text-slate-700 px-5 py-2.5 rounded-full hover:bg-slate-200 transition-colors disabled:opacity-50 text-sm font-medium"
            >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Next Idea
            </button>
            <button 
            onClick={handleExpand} 
            disabled={loading || expanding || !!details}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 text-sm font-medium shadow-lg shadow-blue-200"
            >
            {expanding ? 'Analyzing...' : 'Build This'} <ArrowRight size={16} />
            </button>
        </div>

        {details && (
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-4 text-left text-sm text-slate-700 animate-fadeIn whitespace-pre-wrap leading-relaxed">
                <h4 className="font-bold text-blue-700 mb-2">Execution Plan:</h4>
                {details}
            </div>
        )}

        <p className="text-xs text-slate-400 mt-4 border-t border-slate-100 pt-4">
          Powered by Gemini AI • Tailored for Indian Markets
        </p>
      </div>
    </BaseModal>
  );
};

export const NotificationModal: React.FC<{isOpen: boolean, onClose: () => void}> = (props) => (
  <BaseModal {...props} title="Notifications" icon={<Bell />}>
    <div className="space-y-4">
      <div className="flex gap-3 items-start p-2 bg-blue-50 rounded-lg border border-blue-100">
          <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 flex-none"></div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Community Alert</h4>
            <p className="text-xs text-slate-500">Bangalore Startups • Just now</p>
            <p className="text-sm text-slate-700 mt-1">New topic "Funding Winter" is trending.</p>
          </div>
      </div>
      {[1, 2].map(i => (
        <div key={i} className="flex gap-3 items-start pb-3 border-b border-slate-50 last:border-0">
           <div className="h-2 w-2 rounded-full bg-slate-300 mt-2 flex-none"></div>
           <div>
             <h4 className="font-semibold text-slate-800 text-sm">Event Reminder</h4>
             <p className="text-xs text-slate-500">2 hours ago</p>
             <p className="text-sm text-slate-600 mt-1">Don't miss the weekly standup meeting.</p>
           </div>
        </div>
      ))}
    </div>
  </BaseModal>
);

export const DataControlModal: React.FC<{isOpen: boolean, onClose: () => void}> = (props) => (
  <BaseModal {...props} title="Data Privacy Control" icon={<Database />}>
    <div className="space-y-4">
       <div className="bg-green-50 p-4 rounded-lg border border-green-100 flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-full text-green-600"><Database size={20}/></div>
          <div>
              <h4 className="font-bold text-green-900 text-sm">Status: Secure</h4>
              <p className="text-xs text-green-700">Your data is encrypted at rest.</p>
          </div>
       </div>

       <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm font-medium text-slate-700">End-to-End Encryption</span>
                <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div></div>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm font-medium text-slate-700">Share Analytics</span>
                <div className="w-10 h-5 bg-slate-300 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div></div>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm font-medium text-slate-700">Download My Data</span>
                <button className="text-xs bg-white border border-slate-200 hover:bg-slate-50 px-3 py-1.5 rounded-md text-slate-800 font-medium shadow-sm">Request Archive</button>
            </div>
       </div>
       
       <p className="text-xs text-slate-400 text-center pt-2">
         Compliance: DPDP Act 2023 • ISO 27001
       </p>
    </div>
  </BaseModal>
);
