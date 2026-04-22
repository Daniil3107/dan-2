import React, { useState } from 'react';
import { UserProfile, PathType, GeneratedPlan } from '../types';
import { TimelineView, VitapediaView, ChatView, ProView } from './DashboardComponents';
import { LayoutDashboard, BookOpen, MessageSquare, Edit2, Diamond, Flame, Trophy } from 'lucide-react';

interface DashboardProps {
  userProfile: UserProfile;
  path: PathType;
  plan: GeneratedPlan;
  onEdit: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ userProfile, path, plan, onEdit }) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'vitapedia' | 'chat' | 'pro'>('timeline');
  const [xp, setXp] = useState(350);
  const [level, setLevel] = useState(1);

  const handleAddXp = (amount: number) => {
      setXp(prev => {
          const nextXp = prev + amount;
          if (nextXp >= 1000) {
              setLevel(l => l + 1);
              return nextXp - 1000;
          }
          return nextXp;
      });
  };

  // Helper for path display name
  const getPathName = (p: PathType) => {
    if(p === 'zen') return 'Протокол Дзен';
    if(p === 'balance') return 'Протокол Баланс';
    return 'Протокол Биохакер';
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col text-white max-w-md mx-auto shadow-2xl overflow-hidden relative">
      
      {/* Gamification Top Bar */}
      <div className="bg-[#0f0f0f] border-b border-gray-800 p-4 pb-2 relative z-20">
          <div className="flex justify-between items-start mb-3">
            <div>
                 <div className="flex items-center gap-2">
                     <h1 className="text-lg font-display font-bold tracking-wide">
                        {userProfile.name}
                     </h1>
                     <span className="text-black bg-neon-lime px-1.5 py-0.5 rounded text-[10px] font-bold">Lvl {level}</span>
                 </div>
                 <div className="flex items-center gap-2 mt-0.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${path === 'zen' ? 'bg-blue-400' : path === 'balance' ? 'bg-green-400' : 'bg-orange-500'}`}></span>
                    <span className="text-[10px] uppercase tracking-widest text-gray-500">{getPathName(path)}</span>
                 </div>
            </div>
            
            <div className="flex gap-3">
                 <div className="flex flex-col items-center">
                    <div className="flex items-center gap-1 text-orange-500">
                        <Flame size={14} className="fill-orange-500 animate-breathing"/>
                        <span className="text-sm font-bold font-mono">1</span>
                    </div>
                    <span className="text-[8px] text-gray-600 uppercase">День</span>
                 </div>
                 <button onClick={onEdit} className="p-1.5 bg-gray-800 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition-colors">
                    <Edit2 size={14} />
                 </button>
            </div>
          </div>

          {/* XP Bar */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-neon-lime shadow-[0_0_8px_#ccff00] transition-all duration-1000 ease-out"
                    style={{ width: `${(xp / 1000) * 100}%` }}
                ></div>
            </div>
            <span className="text-[9px] text-gray-500 font-mono w-12 text-right">{xp}/1000</span>
          </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'timeline' && <TimelineView plan={plan} path={path} onAddXp={handleAddXp} />}
        {activeTab === 'vitapedia' && <VitapediaView />}
        {activeTab === 'chat' && <ChatView userProfile={userProfile} path={path} />}
        {activeTab === 'pro' && <ProView />}
      </div>

      {/* Bottom Navigation */}
      <div className="h-20 bg-[#111111]/95 backdrop-blur-md border-t border-gray-800 flex justify-around items-center px-2 pb-2 z-20">
        <NavButton 
            active={activeTab === 'timeline'} 
            onClick={() => setActiveTab('timeline')} 
            icon={<LayoutDashboard size={24} />} 
            label="Мой день" 
        />
        <NavButton 
            active={activeTab === 'vitapedia'} 
            onClick={() => setActiveTab('vitapedia')} 
            icon={<BookOpen size={24} />} 
            label="База" 
        />
        <NavButton 
            active={activeTab === 'chat'} 
            onClick={() => setActiveTab('chat')} 
            icon={<MessageSquare size={24} />} 
            label="Vito AI" 
        />
        <NavButton 
            active={activeTab === 'pro'} 
            onClick={() => setActiveTab('pro')} 
            icon={<Diamond size={24} className={activeTab === 'pro' ? 'fill-yellow-500 text-yellow-500' : 'text-yellow-500'} />} 
            label="PRO" 
            special={true}
        />
      </div>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label, special }: any) => (
    <button 
        onClick={onClick}
        className={`flex flex-col items-center gap-1 transition-all duration-300 w-16 ${active ? 'text-neon-lime -translate-y-1' : 'text-gray-500 hover:text-gray-300'} ${special && active ? '!text-yellow-500' : ''}`}
    >
        <div className={`p-1 rounded-xl transition-all ${active ? 'drop-shadow-[0_0_8px_rgba(204,255,0,0.5)]' : ''} ${special && active ? '!drop-shadow-[0_0_10px_rgba(234,179,8,0.6)]' : ''}`}>
            {icon}
        </div>
        <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
    </button>
);