import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, PathType, GeneratedPlan, TimelineEvent, ChatMessage } from '../types';
import { Droplet, Sun, Moon, Coffee, Pill, Search, ChevronDown, Send, Bot, User, CheckCircle2, Circle, AlertTriangle, Clock, Activity, Database, Check, Shield, Zap, Star, Utensils, Minus, Plus, Edit2, Sparkles, Lightbulb, Trophy, RotateCcw } from 'lucide-react';
import { generateHealthAdvice } from '../services/geminiService';
import { NeonBackground } from './WelcomeViews';

// --- Types & Data ---

const VITAPEDIA_DATA = [
  { 
    id: 'mg', 
    title: 'Магний (Magnesium)', 
    category: 'Минерал',
    desc: 'Один из важнейших минералов. Участвует в более чем 300 биохимических реакциях. Критически важен для синтеза АТФ (энергии).',
    deficiency: 'Мышечные судороги, бессонница, тревожность, хроническая усталость.',
    sources: 'Тыквенные семечки, шпинат, миндаль, темный шоколад (85%+), авокадо.',
    dosage: '300-400 мг/сутки.',
    bestTime: 'Вечером, за 1-2 часа до сна (улучшает засыпание).' 
  },
  { 
    id: 'zn', 
    title: 'Цинк (Zinc)', 
    category: 'Минерал',
    desc: 'Второй по важности микроэлемент. Необходим для иммунной системы, заживления ран, синтеза белков и ДНК.',
    deficiency: 'Частые простуды, выпадение волос, белые пятна на ногтях, снижение вкусовых ощущений.',
    sources: 'Устрицы, говядина, тыквенные семечки, нут, кешью.',
    dosage: '10-15 мг/сутки (профилактика).',
    bestTime: 'Утром или днем, строго после еды (натощак может вызвать тошноту).'
  },
  { 
    id: 'd3', 
    title: 'Витамин D3', 
    category: 'Прогормон',
    desc: 'Фактически является стероидным гормоном. Регулирует усвоение кальция, иммунитет и настроение.',
    deficiency: 'Частые инфекции, депрессия, боль в костях, слабость мышц, быстрая утомляемость.',
    sources: 'Солнечный свет, жирная рыба (лосось, сардины), яичные желтки, масло печени трески.',
    dosage: '2000-5000 ME (зависит от анализа крови).',
    bestTime: 'Утром с жирной пищей (жирорастворимый).'
  },
  { 
    id: 'om3', 
    title: 'Омега-3', 
    category: 'Жирные кислоты',
    desc: 'Содержит EPA и DHA кислоты. Снижает системное воспаление, улучшает когнитивные функции и здоровье клеточных мембран.',
    deficiency: 'Сухость кожи, проблемы с памятью, боли в суставах, перепады настроения.',
    sources: 'Дикий лосось, скумбрия, семена чиа, грецкие орехи, печень трески.',
    dosage: '1000-2000 мг (сумма EPA+DHA).',
    bestTime: 'В любое время, желательно разделять на несколько приемов.'
  },
  { 
    id: 'bcomplex', 
    title: 'B-Комплекс', 
    category: 'Витамины',
    desc: 'Группа витаминов (B1, B2, B6, B12 и др.), отвечающая за работу нервной системы и превращение еды в энергию.',
    deficiency: 'Анемия, онемение конечностей, раздражительность, трещины в уголках губ.',
    sources: 'Мясо, печень, яйца, зелень, бобовые, пищевые дрожжи.',
    dosage: 'Согласно инструкции к комплексу.',
    bestTime: 'Первая половина дня (дает энергию).'
  },
  { 
    id: 'c', 
    title: 'Витамин C', 
    category: 'Антиоксидант',
    desc: 'Мощный антиоксидант. Участвует в синтезе коллагена (кожа, суставы) и нейромедиаторов.',
    deficiency: 'Кровоточивость десен, медленное заживление ран, сухая кожа, слабый иммунитет.',
    sources: 'Шиповник, болгарский перец, киви, черная смородина, цитрусовые.',
    dosage: '500-1000 мг/сутки.',
    bestTime: 'В любое время, желательно разделять на несколько приемов.'
  },
  {
    id: 'theanine',
    title: 'L-Теанин',
    category: 'Аминокислота',
    desc: 'Аминокислота, полученная из зеленого чая. Повышает альфа-волны мозга, способствуя расслаблению без сонливости.',
    deficiency: 'Не является незаменимым нутриентом, дефицита не бывает.',
    sources: 'Зеленый чай (Матча), гриб Польский.',
    dosage: '100-200 мг.',
    bestTime: 'Утром вместе с кофе (убирает нервозность от кофеина) или вечером для расслабления.'
  }
];

const FACTS = [
  "Обезвоживание всего на 2% снижает когнитивные способности мозга на 15%.",
  "Синий свет экранов перед сном подавляет выработку мелатонина на 3 часа.",
  "Холодный душ (1-3 мин) может увеличить уровень дофамина на 250%.",
  "Прогулка 10 минут после еды снижает уровень сахара в крови эффективнее таблеток.",
  "Интервальное голодание запускает процесс аутофагии (очищения клеток).",
];

// --- Timeline View ---

interface TimelineProps {
  plan: GeneratedPlan;
  path: PathType;
  onAddXp?: (amount: number) => void;
}

export const TimelineView: React.FC<TimelineProps> = ({ plan, path, onAddXp }) => {
  const [waterConsumed, setWaterConsumed] = useState(0);
  const [factIndex, setFactIndex] = useState(0);
  const [showWaterInput, setShowWaterInput] = useState(false);
  const [manualWater, setManualWater] = useState('');
  const [activeEventIndex, setActiveEventIndex] = useState<number | null>(null);
  const [waterGoalClaimed, setWaterGoalClaimed] = useState(false);
  const [dismissedWaterGoal, setDismissedWaterGoal] = useState(false);
  
  const [events, setEvents] = useState<TimelineEvent[]>([
    { time: '08:00', title: 'Подъем и Гидратация', type: 'water', completed: false },
    { time: '08:30', title: 'Завтрак + D3', type: 'meal', completed: false },
    { time: '11:00', title: 'Блок Глубокой Работы', type: 'sleep', completed: false },
    { time: '13:00', title: 'Обед + Омега-3', type: 'meal', completed: false },
    { time: '15:00', title: 'Водный баланс', type: 'water', completed: false },
    { time: '18:00', title: 'Ужин (Легкий)', type: 'meal', completed: false },
    { time: '22:00', title: 'Магний + Чтение', type: 'supplement', completed: false },
  ]);

  useEffect(() => {
    // Rotate facts randomly on mount
    setFactIndex(Math.floor(Math.random() * FACTS.length));

    // Determine active event based on current time
    const checkTime = () => {
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        
        // Find the event that is closest to now (next one or just passed)
        // Simple logic: Find first uncompleted or first event > current time - 30 mins
        
        let foundIndex = -1;
        for (let i = 0; i < events.length; i++) {
            const [h, m] = events[i].time.split(':').map(Number);
            const eventMinutes = h * 60 + m;
            
            // Highlight current event window (e.g. 15 mins before to 45 mins after)
            if (currentMinutes >= eventMinutes - 15 && currentMinutes <= eventMinutes + 45) {
                foundIndex = i;
                break;
            }
            // Or just highlight next upcoming
            if (eventMinutes > currentMinutes && foundIndex === -1) {
                foundIndex = i;
            }
        }
        if (foundIndex !== -1) setActiveEventIndex(foundIndex);
    };
    
    checkTime();
    const timer = setInterval(checkTime, 60000); // Check every minute
    return () => clearInterval(timer);

  }, []);

  const toggleEvent = (index: number) => {
    const newEvents = [...events];
    newEvents[index].completed = !newEvents[index].completed;
    setEvents(newEvents);
    if(newEvents[index].completed && onAddXp) {
        onAddXp(20);
    }
  };

  const updateWater = (amount: number) => {
      setWaterConsumed(prev => {
          const newVal = Math.max(0, prev + amount);
          // Reset claimed state if user drops below target after claiming (though logic below handles re-claiming)
          // Also if user manually edits water, reset dismissed state if they go back below target then up again?
          // For simplicity: If they drop below target, undismiss so it shows again next time they hit target.
          if (newVal < plan.waterIntake) {
             setDismissedWaterGoal(false);
          }
          return newVal;
      });
  };

  const claimWaterGoal = () => {
      if (onAddXp && !waterGoalClaimed) {
          onAddXp(100);
          setWaterGoalClaimed(true);
      }
  };

  const handleManualWater = () => {
      const val = parseInt(manualWater);
      if (!isNaN(val)) {
          updateWater(val);
          setManualWater('');
          setShowWaterInput(false);
      }
  };

  const waterPercentage = Math.round((waterConsumed / plan.waterIntake) * 100);
  const isWaterGoalMet = waterConsumed >= plan.waterIntake;

  return (
    <div className="h-full overflow-y-auto animate-fade-in p-6 pt-4 pb-32 no-scrollbar relative">
      <NeonBackground />
      
      {/* FACT PANEL */}
      <div className="mb-6 relative group animate-slide-up z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-neon-lime/20 to-transparent blur-md rounded-xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
          <div className="bg-gray-900/80 backdrop-blur-xl border border-neon-lime/30 p-5 rounded-xl relative overflow-hidden">
              <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={18} className="text-neon-lime" />
                  <span className="text-neon-lime font-display font-bold text-xs uppercase tracking-widest">Daily Wisdom</span>
              </div>
              <p className="text-gray-200 text-sm italic font-medium leading-relaxed">"{FACTS[factIndex]}"</p>
              
              <div className="mt-3 flex items-center justify-end">
                  <span className="text-[9px] text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full border border-gray-700 flex items-center gap-1">
                      <Sparkles size={8} className="text-yellow-400" /> +10 Knowledge XP
                  </span>
              </div>
          </div>
      </div>

      {/* Water Widget */}
      <div className="mb-8 bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl border border-gray-700 shadow-lg relative overflow-hidden animate-slide-up z-10" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
        <div className="absolute inset-0 bg-neon-cyan/5"></div>
        <div className="absolute bottom-0 left-0 right-0 bg-neon-cyan/20 transition-all duration-700 ease-in-out" style={{ height: `${Math.min(100, waterPercentage)}%` }}></div>
        
        <div className="relative z-10 flex justify-between items-end">
            <div>
                <h3 className="text-3xl font-display font-bold text-white tracking-widest">{waterConsumed} <span className="text-sm font-sans text-gray-400">/ {plan.waterIntake} мл</span></h3>
                <p className="text-neon-cyan text-sm flex items-center gap-1 mt-1"><Droplet size={14}/> Гидратация {Math.min(100, waterPercentage)}%</p>
            </div>
            
            {/* Water Controls */}
            <div className="flex items-center gap-2">
                <button 
                    onClick={() => updateWater(-250)}
                    className="h-10 w-10 rounded-full border-2 border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white hover:bg-white/10 transition-all active:scale-90"
                >
                    <Minus size={20} />
                </button>
                <button 
                    onClick={() => updateWater(250)}
                    className="h-12 w-12 rounded-full border-2 border-neon-cyan bg-neon-cyan text-black flex items-center justify-center hover:bg-white hover:text-black hover:border-white transition-all active:scale-90 shadow-[0_0_15px_rgba(0,243,255,0.4)]"
                >
                    <Plus size={24} className="stroke-[3]" />
                </button>
            </div>
        </div>

        {/* Claim Goal Overlay */}
        {isWaterGoalMet && !waterGoalClaimed && !dismissedWaterGoal && (
             <div 
                className="absolute inset-0 bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center z-30 animate-scale-in p-4 text-center"
             >
                 <Trophy size={40} className="text-neon-lime mb-2 animate-bounce" />
                 <span className="text-white font-bold font-display uppercase tracking-widest text-lg mb-1">Цель достигнута!</span>
                 <span className="text-neon-cyan text-sm mb-6">Подтвердить и забрать XP</span>
                 
                 <div className="flex gap-3 w-full">
                     <button 
                        onClick={() => setDismissedWaterGoal(true)}
                        className="flex-1 py-3 bg-gray-800 text-gray-400 font-bold rounded-xl hover:bg-gray-700 active:scale-95 transition-all text-xs uppercase tracking-wide flex items-center justify-center gap-1"
                     >
                        <RotateCcw size={12} /> Еще не всё
                     </button>
                     <button 
                        onClick={claimWaterGoal}
                        className="flex-1 py-3 bg-neon-lime text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_#ccff00] text-xs uppercase tracking-wide"
                     >
                         ЗАБРАТЬ
                     </button>
                 </div>
             </div>
        )}
        
        {/* Manual Input Trigger */}
        <button 
            onClick={() => setShowWaterInput(true)}
            className="absolute top-3 right-3 p-1.5 text-gray-600 hover:text-white transition-colors z-20"
        >
            <Edit2 size={14} />
        </button>
      </div>
      
      {/* Water Modal */}
      {showWaterInput && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl w-full max-w-xs animate-scale-in">
                  <h3 className="text-lg font-bold text-white mb-4">Ручной ввод воды</h3>
                  <input 
                    autoFocus
                    type="number" 
                    value={manualWater}
                    onChange={(e) => setManualWater(e.target.value)}
                    placeholder="Мл (например, 100)"
                    className="w-full bg-gray-800 text-white p-3 rounded-xl mb-4 outline-none border border-gray-600 focus:border-neon-cyan"
                  />
                  <div className="flex gap-2">
                      <button onClick={() => setShowWaterInput(false)} className="flex-1 py-3 text-gray-400 hover:bg-gray-800 rounded-xl">Отмена</button>
                      <button onClick={handleManualWater} className="flex-1 py-3 bg-neon-cyan text-black font-bold rounded-xl">Добавить</button>
                  </div>
              </div>
          </div>
      )}

      {/* Timeline */}
      <div className="relative border-l-2 border-gray-800 ml-3 space-y-8 pb-10">
            {events.map((event, idx) => (
                <div 
                    key={idx} 
                    className={`relative pl-8 group cursor-pointer animate-slide-up transition-all duration-300 ${activeEventIndex === idx ? 'scale-[1.02]' : ''}`}
                    style={{ animationDelay: `${0.3 + idx * 0.05}s`, opacity: 0, animationFillMode: 'forwards' }} 
                    onClick={() => toggleEvent(idx)}
                >
                    {/* Time-based Glow Background for Active Item */}
                    {activeEventIndex === idx && (
                         <div className="absolute -inset-4 bg-neon-lime/5 rounded-xl border border-neon-lime/20 -z-10 animate-pulse-slow"></div>
                    )}

                    <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 transition-all duration-300 ${event.completed ? 'bg-neon-lime border-neon-lime shadow-[0_0_8px_#ccff00]' : activeEventIndex === idx ? 'bg-gray-900 border-neon-lime animate-pulse' : 'bg-gray-900 border-gray-600 group-hover:border-neon-lime'}`}>
                        {event.completed && <CheckCircle2 size={12} className="text-black" />}
                    </div>
                    
                    <div className={`transition-all duration-300 transform group-active:scale-[0.98] ${event.completed ? 'opacity-50 line-through' : 'opacity-100'}`}>
                        <span className={`text-xs font-mono mb-1 block ${activeEventIndex === idx ? 'text-neon-lime font-bold' : 'text-gray-500'}`}>{event.time}</span>
                        <h4 className={`text-white font-medium text-base transition-colors ${activeEventIndex === idx ? 'text-neon-lime' : 'group-hover:text-neon-lime'}`}>{event.title}</h4>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                            {event.type === 'water' ? 'Вода' : event.type === 'meal' ? 'Еда' : event.type === 'supplement' ? 'БАД' : 'Режим'}
                        </span>
                    </div>
                </div>
            ))}
      </div>
    </div>
  );
};

// --- Vitapedia View ---

export const VitapediaView: React.FC = () => {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <div className="h-full overflow-y-auto p-6 pt-4 pb-32 animate-fade-in pr-1">
            <NeonBackground />
            <h2 className="text-2xl font-display text-white mb-6 animate-slide-up relative z-10">Vitapedia</h2>
            <div className="space-y-4 relative z-10">
                {VITAPEDIA_DATA.map((item, idx) => (
                    <div 
                        key={item.id} 
                        className={`bg-gray-800/40 backdrop-blur-md rounded-xl overflow-hidden border transition-all duration-300 animate-slide-up ${expandedId === item.id ? 'border-neon-lime shadow-[0_0_15px_rgba(204,255,0,0.2)]' : 'border-gray-700 hover:border-gray-500'}`}
                        style={{ animationDelay: `${idx * 0.05}s`, opacity: 0, animationFillMode: 'forwards' }}
                    >
                        <button 
                            onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                            className="w-full flex justify-between items-center p-4 text-left active:bg-gray-700/50 transition-colors group"
                        >
                            <div>
                                <span className="text-lg font-bold text-gray-200 block group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-neon-lime group-hover:to-white group-hover:bg-[length:200%_auto] group-hover:animate-shimmer transition-all">
                                    {item.title}
                                </span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">{item.category}</span>
                            </div>
                            <ChevronDown 
                                className={`text-gray-400 transition-transform duration-300 ${expandedId === item.id ? 'rotate-180 text-neon-lime' : ''}`} 
                                size={20}
                            />
                        </button>
                        
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedId === item.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="p-5 pt-0 text-sm text-gray-300 space-y-4">
                                
                                <p className="leading-relaxed border-l-2 border-neon-lime pl-3 italic">
                                    {item.desc}
                                </p>

                                <div className="grid grid-cols-1 gap-3 mt-4">
                                    <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700/50">
                                        <div className="flex items-center gap-2 text-red-400 mb-1">
                                            <AlertTriangle size={14} />
                                            <span className="font-bold uppercase text-[10px] tracking-wider">Признаки дефицита</span>
                                        </div>
                                        <p className="text-xs text-gray-400">{item.deficiency}</p>
                                    </div>
                                    {/* Sources and Dosage blocks similar to previous */}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Chat View ---

interface ChatViewProps {
    userProfile: UserProfile;
    path: PathType;
}

export const ChatView: React.FC<ChatViewProps> = ({ userProfile, path }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: '1', role: 'model', text: `Привет, ${userProfile.name}. Я готов помочь с твоим протоколом. Как самочувствие сегодня?`, timestamp: new Date() }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        const responseText = await generateHealthAdvice(userMsg.text, userProfile, path);

        const aiMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: responseText,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, aiMsg]);
        setLoading(false);
    };

    return (
        <div className="flex flex-col h-full p-6 pt-4 pb-24 animate-fade-in">
            <NeonBackground />
            {/* Header */}
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-800 animate-slide-up z-10">
                <div className="w-10 h-10 rounded-full bg-neon-lime/10 flex items-center justify-center border border-neon-lime/50 animate-pulse-slow">
                    <Bot size={20} className="text-neon-lime" />
                </div>
                <div>
                    <h3 className="text-white font-bold">Vito AI</h3>
                    <p className="text-xs text-neon-lime">Online • Энергия Оптимальна</p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1 scrollbar-thin scrollbar-thumb-gray-700 z-10">
                {messages.map((msg, idx) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-scale-in origin-bottom`}>
                        <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                            msg.role === 'user' 
                                ? 'bg-gray-800/80 text-white rounded-tr-none shadow-md backdrop-blur-sm border border-gray-700' 
                                : 'bg-neon-lime/10 text-gray-200 border border-neon-lime/20 rounded-tl-none backdrop-blur-sm'
                        }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start animate-fade-in w-full">
                         <div className="max-w-[60%] p-4 rounded-2xl rounded-tl-none bg-neon-lime/5 border border-neon-lime/20 backdrop-blur-sm relative overflow-hidden">
                            {/* Shimmer Effect */}
                            <div className="absolute inset-0 bg-white/5 animate-shimmer" style={{ background: 'linear-gradient(90deg, transparent, rgba(204,255,0,0.1), transparent)', backgroundSize: '200% 100%' }}></div>
                            <div className="flex gap-1.5 items-center relative z-10">
                                <span className="w-2 h-2 bg-neon-lime/50 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-neon-lime/50 rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-neon-lime/50 rounded-full animate-bounce delay-200"></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="relative animate-slide-up z-10">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Спроси Vito..."
                    className="w-full bg-gray-800/50 backdrop-blur-md border border-gray-700 text-white pl-4 pr-12 py-3 rounded-xl focus:ring-1 focus:ring-neon-lime placeholder-gray-500 shadow-inner"
                />
                <button 
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                    className="absolute right-2 top-2 p-1.5 bg-neon-lime text-black rounded-lg hover:bg-white disabled:opacity-50 transition-all active:scale-90"
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
};

// --- PRO Pricing View ---

export const ProView: React.FC = () => {
    return (
        <div className="h-full overflow-y-auto p-6 pt-4 pb-32 animate-fade-in px-1">
            <NeonBackground />
            <h2 className="text-2xl font-display text-white mb-2 text-center animate-slide-up relative z-10">Level Up your Health</h2>
            <p className="text-gray-400 text-sm text-center mb-8 animate-slide-up-delay opacity-0 relative z-10" style={{ animationFillMode: 'forwards' }}>Разблокируй полный потенциал организма</p>

            <div className="space-y-6 relative z-10">
                
                {/* Starter Card */}
                <div className="bg-gray-800/40 backdrop-blur-md border border-gray-700 rounded-2xl p-6 relative animate-slide-up opacity-0" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
                    <h3 className="text-lg font-bold text-gray-300 mb-1">STARTER</h3>
                    <p className="text-2xl font-display text-white mb-4">Бесплатно</p>
                    
                    <ul className="space-y-3 mb-6">
                        <li className="flex items-center gap-3 text-sm text-gray-400">
                            <Check size={16} /> Трекинг воды
                        </li>
                        <li className="flex items-center gap-3 text-sm text-gray-400">
                            <Check size={16} /> Базовая Vitapedia
                        </li>
                        <li className="flex items-center gap-3 text-sm text-gray-400">
                            <Check size={16} /> 3 Базовых Пути
                        </li>
                    </ul>

                    <button disabled className="w-full py-3 bg-gray-800/50 text-gray-500 rounded-xl font-medium cursor-not-allowed border border-gray-700">
                        Текущий план
                    </button>
                </div>

                {/* VITA PRO Card */}
                <div className="bg-gradient-to-b from-gray-800/90 to-gray-900/90 backdrop-blur-xl border border-yellow-500/50 rounded-2xl p-6 relative shadow-[0_0_35px_rgba(234,179,8,0.2)] transform hover:scale-[1.03] transition-all duration-300 animate-slide-up opacity-0" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg animate-pulse-slow">
                        Рекомендуем
                    </div>

                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="text-lg font-bold text-yellow-500 flex items-center gap-2">
                                <Star size={18} className="fill-yellow-500" /> VITA PRO
                            </h3>
                        </div>
                    </div>
                    
                    <div className="mb-6">
                        <p className="text-3xl font-display font-bold text-white">199₽ <span className="text-sm font-sans text-gray-400 font-normal">/ месяц</span></p>
                    </div>
                    
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-center gap-3 text-sm text-white">
                            <div className="bg-yellow-500/20 p-1 rounded text-yellow-500"><Zap size={14} /></div>
                            🧠 Безлимитный Vito AI
                        </li>
                        <li className="flex items-center gap-3 text-sm text-white">
                            <div className="bg-yellow-500/20 p-1 rounded text-yellow-500"><Activity size={14} /></div>
                            📊 Глубокая аналитика
                        </li>
                        <li className="flex items-center gap-3 text-sm text-white">
                             <div className="bg-yellow-500/20 p-1 rounded text-yellow-500"><Utensils size={14} /></div>
                             🥗 Персональные рецепты
                        </li>
                    </ul>

                    <button 
                        onClick={() => console.log("Payment Started")}
                        className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl transition-all shadow-lg shadow-yellow-500/20 active:scale-95 relative overflow-hidden group"
                    >
                        <span className="relative z-10">Активировать PRO</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </button>
                </div>

                <p className="text-center text-xs text-gray-600 animate-slide-up" style={{ animationDelay: '0.7s', opacity: 0, animationFillMode: 'forwards' }}>
                    Отмена в любой момент. Безопасная оплата.
                </p>
            </div>
        </div>
    );
};