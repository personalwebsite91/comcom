import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, MessageCircle, Mic, Lock, Shield, 
  Send, Video, Calendar, FileText, Info, Users, MoreVertical
} from 'lucide-react';
import { Community, TabState, Message, Announcement } from '../types';
import { MOCK_ANNOUNCEMENTS, MOCK_MEETINGS, SIMULATED_MESSAGES, SIMULATED_USERS } from '../constants';
import { generateChatReply, generateAnnouncement } from '../services/geminiService';

interface CommunityDetailProps {
  community: Community;
  onBack: () => void;
}

export const CommunityDetail: React.FC<CommunityDetailProps> = ({ community, onBack }) => {
  const [activeTab, setActiveTab] = useState<TabState>(TabState.ANNOUNCEMENTS);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'system', text: '🔒 This conversation is end-to-end encrypted.', timestamp: new Date(Date.now() - 3600000) }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [dynamicAnnouncement, setDynamicAnnouncement] = useState<Announcement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial Data Load
  useEffect(() => {
    const fetchWelcome = async () => {
      const data = await generateAnnouncement(community.name);
      setDynamicAnnouncement({
        id: 'gen-1',
        title: data.title,
        content: data.content,
        date: 'Just now',
        author: 'AI Moderator'
      });
    };
    fetchWelcome();
    
    // Reset Chat
    setMessages([{ id: '1', sender: 'system', text: '🔒 This conversation is end-to-end encrypted.', timestamp: new Date() }]);
  }, [community.id]); // Only when community changes

  // Realtime Chat Simulation
  useEffect(() => {
    let interval: any;
    
    if (activeTab === TabState.GROUP_CHAT) {
        // Initial "history" load if empty
        if (messages.length === 1) {
            const history: Message[] = [
                { id: 'h1', sender: 'other', text: 'Is anyone attending the meetup tomorrow?', timestamp: new Date(Date.now() - 1000 * 60 * 60) },
                { id: 'h2', sender: 'other', text: 'Yes, looking forward to it!', timestamp: new Date(Date.now() - 1000 * 60 * 30) },
            ];
            setMessages(prev => [...prev, ...history]);
        }

        // Simulate incoming messages
        interval = setInterval(() => {
            if (Math.random() > 0.6) { // 40% chance of new message every 5s
                const randomMsg = SIMULATED_MESSAGES[Math.floor(Math.random() * SIMULATED_MESSAGES.length)];
                const randomUser = SIMULATED_USERS[Math.floor(Math.random() * SIMULATED_USERS.length)];
                
                // Add sender name prefix for demo
                const text = `${randomUser}: ${randomMsg}`;
                
                const newMsg: Message = {
                    id: Date.now().toString(),
                    sender: 'other',
                    text: text,
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, newMsg]);
            }
        }, 5000);
    }
    return () => clearInterval(interval);
  }, [activeTab]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async () => {
    if (!inputMsg.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputMsg,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMsg('');
    
    // Simulate Gemini Reply
    setTimeout(async () => {
      const reply = await generateChatReply(userMsg.text, community.name);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'other',
        text: `AI Assistant: ${reply}`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1500);
  };

  const renderContent = () => {
    switch (activeTab) {
      case TabState.ANNOUNCEMENTS:
        return (
          <div className="space-y-6 animate-fadeIn pb-10">
            {/* Pinned / About */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="p-6">
                   <h3 className="font-bold text-lg text-slate-800 mb-2 flex items-center gap-2">
                       <Info size={18} className="text-blue-600"/> About {community.name}
                   </h3>
                   <p className="text-slate-600 leading-relaxed">{community.description}</p>
                   <div className="mt-4 pt-4 border-t border-slate-100 flex gap-6 text-sm">
                       <span className="flex items-center gap-1 text-slate-500"><Users size={16}/> {community.members.toLocaleString()} Members</span>
                       <span className="flex items-center gap-1 text-slate-500">📍 {community.location}</span>
                   </div>
               </div>
            </div>

            {/* Dynamic AI Announcement */}
            {dynamicAnnouncement && (
               <div className="bg-gradient-to-r from-blue-50 to-white border border-blue-100 rounded-xl p-6 shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Info size={100} />
                 </div>
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <div className="flex items-center gap-2">
                     <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">New</span>
                     <h4 className="font-bold text-slate-800 text-lg">{dynamicAnnouncement.title}</h4>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{dynamicAnnouncement.date}</span>
                </div>
                <p className="text-slate-700 mb-3 relative z-10">{dynamicAnnouncement.content}</p>
                <div className="flex items-center gap-2 mt-4">
                     <div className="w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold text-blue-700">AI</div>
                     <span className="text-xs font-semibold text-slate-500">{dynamicAnnouncement.author}</span>
                </div>
              </div>
            )}

            {MOCK_ANNOUNCEMENTS.map(ann => (
              <div key={ann.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-slate-800 text-lg">{ann.title}</h4>
                  <span className="text-xs text-slate-400">{ann.date}</span>
                </div>
                <p className="text-slate-600 mb-4">{ann.content}</p>
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                        {ann.author[0]}
                    </div>
                    <span className="text-xs font-semibold text-slate-500">{ann.author}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case TabState.MEETINGS:
        return (
          <div className="space-y-4 animate-fadeIn pb-10">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800">Community Meetings</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
                   <Video size={16} /> Create
                </button>
             </div>
             {MOCK_MEETINGS.map(meeting => (
               <div key={meeting.id} className={`bg-white border rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm transition-all ${meeting.status === 'live' ? 'border-red-200 ring-4 ring-red-50' : 'border-slate-200 hover:border-blue-200'}`}>
                 <div>
                    <div className="flex items-center gap-3 mb-2">
                      {meeting.status === 'live' && (
                        <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span> LIVE
                        </span>
                      )}
                      <h4 className="font-bold text-slate-800 text-lg">{meeting.title}</h4>
                    </div>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                      <Calendar size={14} /> {meeting.time}
                    </p>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                        {[1,2,3].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs text-slate-500">
                                U{i}
                            </div>
                        ))}
                         <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs text-slate-500 font-medium">
                            +{meeting.participants}
                        </div>
                    </div>
                    <button className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm ${
                      meeting.status === 'live' 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-white border border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}>
                      {meeting.status === 'live' ? 'Join Now' : 'RSVP'}
                    </button>
                 </div>
               </div>
             ))}
          </div>
        );

      case TabState.GROUP_CHAT:
      case TabState.SINGLE_CHAT:
        return (
          <div className="flex flex-col h-[650px] bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden animate-fadeIn">
            {/* Chat Header */}
            <div className="p-4 bg-white border-b border-slate-100 flex justify-between items-center z-10 shadow-sm">
               <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${activeTab === TabState.GROUP_CHAT ? 'bg-gradient-to-br from-blue-500 to-indigo-600' : 'bg-gradient-to-br from-emerald-500 to-teal-600'}`}>
                    {activeTab === TabState.GROUP_CHAT ? <Users size={20}/> : <Lock size={20}/>}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">
                      {activeTab === TabState.GROUP_CHAT ? 'Community Lounge' : 'Encrypted Private Chat'}
                    </h4>
                    <p className="text-xs text-green-600 flex items-center gap-1 font-medium">
                      <Shield size={10} /> AES-256 Encrypted • {activeTab === TabState.GROUP_CHAT ? '32 Online' : 'Active'}
                    </p>
                  </div>
               </div>
               <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={20}/></button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 custom-scrollbar">
               {messages.map(msg => (
                 <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : msg.sender === 'system' ? 'justify-center' : 'justify-start'}`}>
                    {msg.sender === 'system' ? (
                        <span className="text-[10px] text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{msg.text}</span>
                    ) : (
                        <div className={`max-w-[75%] flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                             {msg.sender === 'other' && (
                                <span className="text-[10px] text-slate-500 ml-1 mb-0.5">{msg.text.split(':')[0]}</span>
                             )}
                            <div className={`px-4 py-2.5 text-sm shadow-sm relative ${
                            msg.sender === 'user' 
                            ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm' 
                            : 'bg-white text-slate-800 border border-slate-200 rounded-2xl rounded-tl-sm'
                            }`}>
                            {msg.sender === 'other' ? msg.text.split(':').slice(1).join(':') : msg.text}
                            </div>
                            <span className="text-[10px] text-slate-400 mt-1 mx-1">
                                {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </span>
                        </div>
                    )}
                 </div>
               ))}
               <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-slate-200 bg-white">
               <div className="flex gap-3 items-center">
                 <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"><Mic size={20}/></button>
                 <div className="flex-1 relative">
                    <input 
                    type="text" 
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="w-full bg-slate-100 border-transparent focus:bg-white border focus:border-blue-500 rounded-full pl-5 pr-10 py-3 text-sm focus:outline-none transition-all"
                    />
                 </div>
                 <button 
                  onClick={handleSendMessage}
                  className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors disabled:opacity-50 shadow-md shadow-blue-200"
                  disabled={!inputMsg.trim()}
                 >
                   <Send size={18} />
                 </button>
               </div>
            </div>
          </div>
        );

      case TabState.DATA_VAULT:
        return (
          <div className="animate-fadeIn space-y-6 pb-10">
            <div className="bg-white p-8 rounded-xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Shield size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Secured Data Vault</h3>
                <p className="text-slate-500 text-sm mt-1">Access Level: <span className="text-emerald-600 font-bold">Verified Member</span></p>
              </div>
              <p className="text-slate-600 max-w-lg mx-auto text-sm">
                All community assets, contracts, and shared resources are stored here. Access is logged and encrypted.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                 <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-medium shadow-sm transition-colors text-sm">
                    Upload New
                </button>
              </div>
            </div>

            <div>
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">Available Resources</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                    { name: "Community_Guidelines_v2.pdf", size: "2.4 MB", date: "2 days ago", type: "PDF" },
                    { name: "Investor_Connect_List.xlsx", size: "1.1 MB", date: "1 week ago", type: "XLS" },
                    { name: "Meeting_Minutes_Oct.docx", size: "850 KB", date: "2 weeks ago", type: "DOC" },
                    { name: "Legal_Framework.pdf", size: "4.2 MB", date: "1 month ago", type: "PDF" }
                ].map((file, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs ${file.type === 'PDF' ? 'bg-red-50 text-red-600' : file.type === 'XLS' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                            {file.type}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-slate-800 text-sm truncate group-hover:text-blue-700">{file.name}</h5>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                <span>{file.size}</span>
                                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                <span>{file.date}</span>
                            </div>
                        </div>
                        <button className="text-slate-400 hover:text-blue-600 p-2"><Lock size={16} /></button>
                    </div>
                ))}
                </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-slate-500 hover:text-blue-600 transition-colors font-medium text-sm group"
      >
        <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center mr-2 group-hover:border-blue-200 group-hover:bg-blue-50">
            <ArrowLeft size={16} />
        </div>
        Back to Dashboard
      </button>

      {/* Community Header (Cover + Avatar) */}
      <div className="relative mb-8 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm group">
          <div className="h-48 md:h-64 w-full relative">
               <img src={community.imageUrl} alt="cover" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
              <button className="bg-white/20 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-white/30 transition-colors">
                  Share
              </button>
              <button className="bg-white/20 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-white/30 transition-colors">
                  Report
              </button>
          </div>
          <div className="px-6 pb-6 relative flex flex-col md:flex-row items-start md:items-end gap-6 -mt-12 md:-mt-16">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-white shadow-md overflow-hidden bg-white flex-none">
                   <img src={`https://ui-avatars.com/api/?name=${community.name}&background=2563eb&color=fff&size=256`} alt="logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-white md:mb-2">
                   <h1 className="text-2xl md:text-3xl font-bold leading-tight shadow-black drop-shadow-md">{community.name}</h1>
                   <p className="text-white/90 text-sm md:text-base font-medium drop-shadow-sm flex items-center gap-2 mt-1">
                       {community.category} Community <span className="w-1 h-1 bg-white rounded-full"></span> {community.location}
                   </p>
              </div>
              <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
                  <button className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-blue-200/50 transition-all transform hover:-translate-y-0.5 text-sm">
                      Joined
                  </button>
              </div>
          </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <div className="w-full lg:w-72 flex-none space-y-6">
           <nav className="space-y-1 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
             {[
               { id: TabState.ANNOUNCEMENTS, label: 'Announcements', icon: <Info size={18}/> },
               { id: TabState.MEETINGS, label: 'Meetings & Events', icon: <Mic size={18}/> },
               { id: TabState.GROUP_CHAT, label: 'Secured Group Chat', icon: <MessageCircle size={18}/> },
               { id: TabState.SINGLE_CHAT, label: 'Private Messaging', icon: <Lock size={18}/> },
               { id: TabState.DATA_VAULT, label: 'Data Vault', icon: <Shield size={18}/> },
             ].map(item => (
               <button
                 key={item.id}
                 onClick={() => setActiveTab(item.id)}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                   activeTab === item.id 
                   ? 'bg-blue-50 text-blue-700 font-bold' 
                   : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                 }`}
               >
                 <span className={`${activeTab === item.id ? 'text-blue-600' : 'text-slate-400'}`}>{item.icon}</span>
                 {item.label}
                 {activeTab === item.id && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600"></span>}
               </button>
             ))}
           </nav>

           {/* Sidebar Widget */}
           <div className="bg-gradient-to-br from-indigo-900 to-blue-900 rounded-xl p-5 text-white shadow-md relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10"><Shield size={80}/></div>
               <h4 className="font-bold text-lg mb-2 relative z-10">Premium Member?</h4>
               <p className="text-blue-100 text-sm mb-4 relative z-10">Get access to exclusive investor meetings and advanced data analytics.</p>
               <button className="w-full py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-lg text-sm font-semibold transition-colors relative z-10">
                   Upgrade Now
               </button>
           </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-h-[600px]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};