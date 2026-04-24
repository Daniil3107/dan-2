import React, { useEffect, useState } from 'react';
import { UserProfile, PathType, PathConfig, GeneratedPlan, Meal } from '../types';
import { Activity, Zap, Brain, Leaf, ArrowRight, Loader2, Check, Droplet, Utensils, X, Plus, Edit3, ChevronRight, ChevronLeft, Calculator, Pill, Apple, Flame } from 'lucide-react';

// --- Shared Components ---

export const NeonBackground = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-[#050505]"></div>
        
        {/* Moving Gradients - Restored and made smooth */}
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] animate-spin-slow opacity-30 mix-blend-screen" 
             style={{ 
                 background: 'radial-gradient(circle at center, rgba(204, 255, 0, 0.1) 0%, rgba(204, 255, 0, 0.05) 30%, transparent 60%)',
                 animationDuration: '40s' 
             }}></div>
             
        <div className="absolute top-[-20%] right-[-20%] w-[800px] h-[800px] rounded-full blur-[100px] animate-float opacity-30 mix-blend-screen"
             style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.15) 0%, transparent 70%)' }}></div>
        
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[100px] animate-float-delayed opacity-30 mix-blend-screen"
             style={{ background: 'radial-gradient(circle, rgba(0,243,255,0.15) 0%, transparent 70%)' }}></div>

        <div className="absolute top-[20%] left-[40%] w-[800px] h-[800px] rounded-full blur-[150px] animate-float opacity-20 mix-blend-screen"
             style={{ background: 'radial-gradient(circle, rgba(217,70,239,0.15) 0%, transparent 70%)' }}></div>
        
        {/* Smooth Cyberpunk Grid overlay */}
        <div className="absolute inset-0 opacity-[0.15]" 
             style={{ 
                 backgroundImage: 'linear-gradient(rgba(204, 255, 0, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(204, 255, 0, 0.5) 1px, transparent 1px)',
                 backgroundSize: '40px 40px',
                 maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 40%, transparent 100%)',
                 WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 40%, transparent 100%)'
             }}></div>
    </div>
);

// --- Splash Screen ---
export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50 overflow-hidden">
      <NeonBackground />
      <div className="relative animate-heartbeat z-10">
        <div className="absolute inset-0 bg-neon-lime opacity-40 blur-3xl rounded-full"></div>
        <Activity size={80} className="text-neon-lime relative z-10 drop-shadow-[0_0_25px_rgba(204,255,0,0.8)]" />
      </div>
      <h1 className="mt-6 text-5xl font-display font-bold text-white tracking-widest animate-slide-up z-10 drop-shadow-lg">
        VitaWell
      </h1>
      <p className="mt-2 text-neon-lime text-sm font-sans animate-slide-up-delay z-10 opacity-0 tracking-widest uppercase font-bold" style={{ animationFillMode: 'forwards' }}>
        System Initialization
      </p>
    </div>
  );
};

// --- Onboarding ---

interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
  delayClass?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, placeholder, type = "text", delayClass = "" }) => (
  <div className={`mb-4 transition-all duration-500 transform ${delayClass}`}>
    <label className="block text-xs uppercase tracking-wider text-neon-lime font-bold mb-1 ml-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full glass-panel text-white p-4 rounded-xl border border-gray-700 focus:border-neon-lime focus:ring-1 focus:ring-neon-lime outline-none transition-all placeholder-gray-600 focus:shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:border-gray-500 bg-gray-900/50"
    />
  </div>
);

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
  onBack?: () => void;
  initialData?: UserProfile;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onBack, initialData }) => {
  const [formData, setFormData] = useState<UserProfile>(initialData || {
    name: '',
    age: '',
    height: '',
    weight: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.age && formData.height && formData.weight) {
      onComplete(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex flex-col p-6 max-w-md mx-auto justify-center relative">
      <NeonBackground />
      
      {onBack && (
        <button 
            onClick={onBack}
            className="absolute top-6 left-6 p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors z-20"
        >
            <ChevronLeft size={24} />
        </button>
      )}

      <div className="mb-8 z-10 animate-slide-up">
        <h2 className="text-3xl font-display text-white mb-2">Привет. Я <span className="text-neon-lime drop-shadow-[0_0_15px_rgba(204,255,0,0.8)]">Vito</span>.</h2>
        <p className="text-gray-400">Введи данные для калибровки био-матрицы.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2 z-10">
        <div className="animate-slide-up" style={{ animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}>
            <InputField 
              label="Имя" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Твое имя" 
            />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
            <InputField 
              label="Возраст" 
              name="age" 
              type="number" 
              value={formData.age} 
              onChange={handleChange} 
              placeholder="25" 
            />
        </div>
        <div className="flex gap-4 animate-slide-up" style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}>
          <InputField 
            label="Рост (см)" 
            name="height" 
            type="number" 
            value={formData.height} 
            onChange={handleChange} 
            placeholder="175" 
          />
          <InputField 
            label="Вес (кг)" 
            name="weight" 
            type="number" 
            value={formData.weight} 
            onChange={handleChange} 
            placeholder="70" 
          />
        </div>
        
        <div className="animate-slide-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
            <button 
              type="submit"
              className="w-full mt-8 bg-neon-lime text-black font-black uppercase tracking-wider py-4 rounded-xl hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 group transform active:scale-95 shadow-[0_0_20px_rgba(204,255,0,0.4)] hover:shadow-[0_0_40px_rgba(204,255,0,0.6)]"
            >
              Далее <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
      </form>
    </div>
  );
};

// --- Streak Success ---

const PremiumFlame = () => (
    <div className="relative flex items-center justify-center w-64 h-64">
        {/* Deep Ambient Glow */}
        <div className="absolute inset-0 bg-orange-600/30 blur-[60px] rounded-full animate-pulse-slow"></div>
        <div className="absolute inset-8 bg-gradient-to-t from-red-600/50 to-yellow-400/50 blur-[30px] rounded-full animate-breathing"></div>
        
        {/* Floating Container for Flame and Number */}
        <div className="relative z-10 flex flex-col items-center justify-center animate-float">
            <svg width="0" height="0" className="absolute">
                <linearGradient id="flame-gradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#dc2626" /> {/* red-600 */}
                    <stop offset="30%" stopColor="#ea580c" /> {/* orange-600 */}
                    <stop offset="70%" stopColor="#fde047" /> {/* yellow-300 */}
                    <stop offset="100%" stopColor="#fef08a" /> {/* yellow-200 */}
                </linearGradient>
            </svg>
            
            <Flame 
                size={160} 
                stroke="none"
                fill="url(#flame-gradient)"
                className="drop-shadow-[0_0_40px_rgba(234,88,12,0.8)]"
            />
            
            {/* The Number perfectly positioned inside the thickest part of the flame */}
            <div className="absolute inset-0 flex items-center justify-center pt-12">
                <span 
                    className="text-6xl font-black font-display text-white tracking-tighter animate-pulse" 
                    style={{ 
                        textShadow: '0px 4px 25px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,1)',
                    }}
                >
                    1
                </span>
            </div>
        </div>
    </div>
);

export const StreakSuccess: React.FC<{ onContinue: () => void }> = ({ onContinue }) => {
    return (
        <div className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-center z-50 p-6 text-center">
            <NeonBackground />
            
            <div className="relative mb-8 animate-scale-in z-10 flex flex-col items-center justify-center">
                <div className="relative w-60 h-60 flex items-center justify-center">
                     <PremiumFlame />
                </div>
            </div>

            <h2 className="text-4xl font-display font-bold text-white mb-4 animate-slide-up z-10 drop-shadow-lg">
                НАЧАЛО СЕРИИ!
            </h2>
            <p className="text-gray-300 text-lg mb-12 max-w-xs animate-slide-up-delay z-10 opacity-0 mx-auto" style={{ animationFillMode: 'forwards' }}>
                Первый день твоего нового био-ритма зафиксирован.
            </p>

            <button 
                onClick={onContinue}
                className="w-full max-w-xs bg-orange-500 hover:bg-orange-400 text-black font-black uppercase tracking-widest py-5 rounded-2xl transition-all shadow-[0_0_30px_rgba(249,115,22,0.4)] active:scale-95 animate-slide-up z-10 hover:scale-105"
                style={{ animationDelay: '0.5s' }}
            >
                ПРОДОЛЖИТЬ
            </button>
        </div>
    );
};

// --- Path Selection ---
interface PathSelectionProps {
  onSelect: (path: PathType) => void;
  onBack?: () => void;
}

export const PathSelection: React.FC<PathSelectionProps> = ({ onSelect, onBack }) => {
  const paths: PathConfig[] = [
    {
      id: 'zen',
      title: 'Дзен',
      description: 'Снижение стресса. Плавные привычки. Мягкая оптимизация.',
      color: 'border-neon-lime text-neon-lime shadow-neon-lime/20',
      hexColor: '#ccff00',
      icon: 'Leaf'
    },
    {
      id: 'balance',
      title: 'Баланс',
      description: 'Оптимальная продуктивность. Золотая середина дисциплины.',
      color: 'border-white text-white shadow-white/20',
      hexColor: '#ffffff',
      icon: 'Activity'
    },
    {
      id: 'biohacker',
      title: 'Биохакер',
      description: 'Максимум ресурсов. Строгий контроль. Мощные стеки.',
      color: 'border-neon-purple text-neon-purple shadow-neon-purple/20',
      hexColor: '#d946ef',
      icon: 'Zap'
    }
  ];

  return (
    <div className="min-h-screen p-6 max-w-md mx-auto flex flex-col justify-center relative">
      <NeonBackground />
      
      {onBack && (
        <button 
            onClick={onBack}
            className="absolute top-6 left-6 p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors z-20"
        >
            <ChevronLeft size={24} />
        </button>
      )}

      <h2 className="text-2xl font-display text-white mb-6 text-center z-10 animate-slide-up">Выбери свой Путь</h2>
      
      <div className="space-y-4 z-10">
        {paths.map((path, index) => (
          <button
            key={path.id}
            onClick={() => onSelect(path.id)}
            className={`w-full text-left p-6 rounded-2xl border-2 glass-panel transition-all transform hover:scale-[1.03] active:scale-95 group shadow-lg hover:shadow-2xl opacity-0 animate-slide-up hover:bg-gray-800 ${path.color}`}
            style={{ animationDelay: `${index * 0.15 + 0.2}s`, animationFillMode: 'forwards' }}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold font-display text-white">{path.title}</h3>
              {path.id === 'zen' && <Leaf size={24} className={path.color.split(' ')[1]} />}
              {path.id === 'balance' && <Activity size={24} className={path.color.split(' ')[1]} />}
              {path.id === 'biohacker' && <Zap size={24} className={path.color.split(' ')[1]} />}
            </div>
            <p className="text-gray-400 text-sm group-hover:text-gray-200 transition-colors">{path.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Plan Preference Selection ---

interface PlanPreferenceProps {
    onSelect: (includeMeals: boolean) => void;
    onBack?: () => void;
}

export const PlanPreference: React.FC<PlanPreferenceProps> = ({ onSelect, onBack }) => {
    return (
        <div className="min-h-screen p-6 max-w-md mx-auto flex flex-col justify-center relative">
            <NeonBackground />
            
            {onBack && (
                <button 
                    onClick={onBack}
                    className="absolute top-6 left-6 p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors z-20"
                >
                    <ChevronLeft size={24} />
                </button>
            )}

            <h2 className="text-2xl font-display text-white mb-2 text-center z-10 animate-slide-up">Настройка ИИ</h2>
            <p className="text-gray-400 text-center mb-8 z-10 animate-slide-up delay-100">Калибровка модулей</p>

            <div className="space-y-4 z-10">
                <button
                    onClick={() => onSelect(true)}
                    className="w-full text-left p-6 rounded-2xl border border-neon-lime glass-panel hover:bg-neon-lime/10 transition-all transform hover:scale-[1.02] active:scale-95 group shadow-[0_0_15px_rgba(204,255,0,0.2)] animate-slide-up"
                    style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
                >
                    <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-neon-lime/20 rounded-full text-neon-lime">
                            <Utensils size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold font-display text-white">Полный План</h3>
                            <span className="text-xs text-neon-lime font-bold uppercase tracking-wider">Рекомендуется</span>
                        </div>
                    </div>
                    <ul className="text-sm text-gray-400 space-y-1 ml-2">
                        <li className="flex items-center gap-2"><Check size={12} className="text-neon-lime" /> Персональное меню блюд</li>
                        <li className="flex items-center gap-2"><Check size={12} className="text-neon-lime" /> Подсчет калорий и макро</li>
                        <li className="flex items-center gap-2"><Check size={12} className="text-neon-lime" /> Витаминный стек</li>
                        <li className="flex items-center gap-2"><Check size={12} className="text-neon-lime" /> Трекинг воды</li>
                    </ul>
                </button>

                <button
                    onClick={() => onSelect(false)}
                    className="w-full text-left p-6 rounded-2xl border border-gray-600 glass-panel hover:bg-gray-800 transition-all transform hover:scale-[1.02] active:scale-95 group shadow-lg animate-slide-up hover:border-white"
                    style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}
                >
                    <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-gray-700/50 rounded-full text-white">
                            <Pill size={24} />
                        </div>
                         <div>
                            <h3 className="text-lg font-bold font-display text-white">Только Биохакинг</h3>
                        </div>
                    </div>
                    <ul className="text-sm text-gray-400 space-y-1 ml-2">
                        <li className="flex items-center gap-2"><Check size={12} /> Витаминный стек</li>
                        <li className="flex items-center gap-2"><Check size={12} /> Трекинг воды</li>
                        <li className="flex items-center gap-2"><X size={12} className="text-gray-600"/> <span className="text-gray-500">Без меню питания</span></li>
                    </ul>
                </button>
            </div>
        </div>
    );
};


// --- Plan Generation ---
export const PlanGeneration: React.FC<{ onComplete: () => void; path: PathType }> = ({ onComplete, path }) => {
  const [status, setStatus] = useState("Инициализация нейросети...");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = [
      "Анализ биометрических данных...",
      "Расчет нормы гидратации...",
      "Синтез витаминного стека...",
      "Генерация визуализаций...",
      "Финализация матрицы дня...",
    ];

    let currentStep = 0;
    const totalDuration = 5000; 
    
    const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 1, 100));
    }, totalDuration / 100);

    const stepInterval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setStatus(steps[currentStep]);
      } else {
        clearInterval(stepInterval);
        setTimeout(onComplete, 800);
      }
    }, 1000);

    return () => {
        clearInterval(stepInterval);
        clearInterval(progressInterval);
    };
  }, [onComplete, path]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-900 relative overflow-hidden">
      <NeonBackground />
      <div className="relative z-10">
        <div className="relative w-32 h-32 flex items-center justify-center animate-heartbeat">
            {/* Pulsing ripples */}
            <div className="absolute inset-0 bg-neon-lime rounded-full animate-ping opacity-20"></div>
            <div className="absolute inset-0 bg-neon-lime rounded-full animate-ping delay-75 opacity-10" style={{ animationDuration: '2s' }}></div>
            <div className="absolute inset-0 rounded-full border-2 border-neon-lime/30 animate-spin-slow"></div>
            <div className="absolute inset-2 rounded-full border-2 border-neon-lime/50 animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
            <Loader2 size={56} className="text-neon-lime animate-spin relative z-10" />
            <div className="absolute inset-0 bg-neon-lime opacity-30 blur-3xl rounded-full"></div>
        </div>
      </div>
      <h2 className="mt-8 text-2xl font-display text-white animate-heartbeat text-center z-10 tracking-widest uppercase drop-shadow-md">
        Processing
      </h2>
      <p className="mt-4 text-neon-lime font-mono text-sm text-center h-6 z-10 animate-fade-in">
        {status}
      </p>

      {/* Progress Bar with Shimmer */}
      <div className="mt-8 w-64 h-1.5 bg-gray-800 rounded-full overflow-hidden z-10 border border-gray-700/50 relative">
          <div 
            className="h-full bg-neon-lime shadow-[0_0_15px_rgba(204,255,0,0.8)] transition-all duration-100 ease-linear relative overflow-hidden" 
            style={{ width: `${progress}%` }}
          >
              <div className="absolute inset-0 bg-white/30 animate-shimmer" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)', backgroundSize: '200% 100%' }}></div>
          </div>
      </div>
    </div>
  );
};

// --- Plan Summary View (EDITABLE) ---

interface PlanSummaryProps {
  plan: GeneratedPlan;
  onUpdate: (plan: GeneratedPlan) => void;
  onConfirm: () => void;
  onBack?: () => void;
}

const SUGGESTED_SUPPLEMENTS = [
    "Витамин C", "Коллаген", "Куркумин", "Спирулина", "Глицин", "Ежовик", "Коэнзим Q10", "Железо"
];

const SUGGESTED_INGREDIENTS = [
    { name: "Семена чиа", cal: 50 },
    { name: "Оливковое масло", cal: 120 },
    { name: "Ягоды", cal: 30 },
    { name: "Орехи", cal: 160 },
    { name: "Мед", cal: 60 },
    { name: "Авокадо (1/2)", cal: 160 },
    { name: "Пармезан", cal: 80 }
];

export const PlanSummary: React.FC<PlanSummaryProps> = ({ plan, onUpdate, onConfirm, onBack }) => {
  const [visible, setVisible] = useState(false);
  const [newVitamin, setNewVitamin] = useState("");
  const [isAddingVit, setIsAddingVit] = useState(false);
  
  // Diet Modal State
  const [showDietModal, setShowDietModal] = useState(false);
  const [newIngredient, setNewIngredient] = useState("");
  const [activeMealId, setActiveMealId] = useState<string | null>(null);


  useEffect(() => {
    setVisible(true);
  }, []);

  // --- Vitamin Logic ---
  const removeVitamin = (index: number) => {
    const newStack = [...plan.supplementStack];
    newStack.splice(index, 1);
    onUpdate({ ...plan, supplementStack: newStack });
  };

  const addVitamin = (name: string) => {
    if (name.trim() && !plan.supplementStack.includes(name.trim())) {
      onUpdate({ ...plan, supplementStack: [...plan.supplementStack, name.trim()] });
      setNewVitamin("");
    }
  };

  // --- Diet & Calories Logic ---
  const recalculateCalories = (meal: Meal, ingredientName: string, action: 'add' | 'remove') => {
      // Very basic logic for demo: assume adding suggest ingredient adds X calories, 
      // assume removing any ingredient removes ~50 calories (average).
      let calChange = 0;
      
      if (action === 'add') {
          const suggested = SUGGESTED_INGREDIENTS.find(i => i.name === ingredientName);
          calChange = suggested ? suggested.cal : 50; // default 50 for custom
      } else {
          // Check if it was a known high cal ingredient name
          const suggested = SUGGESTED_INGREDIENTS.find(i => i.name === ingredientName);
          calChange = -(suggested ? suggested.cal : 50);
      }
      return Math.max(0, meal.calories + calChange);
  };

  const removeIngredient = (mealId: string, ingIndex: number) => {
    const newMeals = plan.meals.map(meal => {
        if(meal.id === mealId) {
            const ingredientName = meal.ingredients[ingIndex];
            const newIng = [...meal.ingredients];
            newIng.splice(ingIndex, 1);
            
            return { 
                ...meal, 
                ingredients: newIng,
                calories: recalculateCalories(meal, ingredientName, 'remove')
            };
        }
        return meal;
    });
    onUpdate({ ...plan, meals: newMeals });
  };

  const addIngredient = (mealId: string, name: string) => {
     if(name.trim()) {
        const newMeals = plan.meals.map(meal => {
            if(meal.id === mealId && !meal.ingredients.includes(name.trim())) {
                return { 
                    ...meal, 
                    ingredients: [...meal.ingredients, name.trim()],
                    calories: recalculateCalories(meal, name.trim(), 'add')
                };
            }
            return meal;
        });
        onUpdate({ ...plan, meals: newMeals });
        setNewIngredient("");
        setActiveMealId(null);
     }
  };


  return (
    <>
      <div className={`min-h-screen p-6 flex flex-col justify-center items-center overflow-y-auto relative`}>
        <NeonBackground />
        
        {onBack && (
            <button 
                onClick={onBack}
                className="absolute top-6 left-6 p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors z-20"
            >
                <ChevronLeft size={24} />
            </button>
        )}

        <div className="w-full max-w-md space-y-6 pb-10 pt-10 z-10">
          
          <div className={`text-center mb-6 transition-all duration-1000 transform ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-block p-3 bg-neon-lime/10 rounded-full mb-4 border border-neon-lime/30 animate-pulse-slow shadow-[0_0_20px_rgba(204,255,0,0.3)]">
              <Check size={32} className="text-neon-lime" />
            </div>
            <h2 className="text-3xl font-display font-bold text-white mb-2">Протокол Готов</h2>
            <p className="text-gray-400 text-sm">Персональная био-архитектура</p>
          </div>

          {/* Stack Card - Editable */}
          <div className={`glass-panel rounded-2xl p-6 relative transition-all duration-700 delay-100 transform hover:border-neon-lime/30 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Zap className="text-neon-lime drop-shadow-[0_0_8px_rgba(204,255,0,0.6)]" size={20} />
                <h3 className="text-lg font-bold text-white">Твой Стек</h3>
              </div>
              <button 
                onClick={() => setIsAddingVit(!isAddingVit)} 
                className={`text-xs px-3 py-1.5 rounded transition-all font-medium active:scale-95 ${isAddingVit ? 'bg-neon-lime text-black shadow-[0_0_10px_rgba(204,255,0,0.4)]' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}
              >
                  {isAddingVit ? 'Готово' : '+ Изменить'}
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {plan.supplementStack.map((item, idx) => (
                <div key={idx} className="group relative animate-scale-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                    <span className="px-3 py-2 pr-7 bg-gray-900/60 rounded-lg text-sm text-gray-200 border border-gray-600 shadow-sm block hover:border-neon-lime/50 transition-colors">
                    {item}
                    </span>
                    <button 
                        onClick={() => removeVitamin(idx)}
                        className="absolute right-1 top-1.5 p-0.5 text-gray-500 hover:text-red-400 opacity-60 hover:opacity-100 transition-all active:scale-90"
                    >
                        <X size={14} />
                    </button>
                </div>
              ))}
            </div>

            {isAddingVit && (
                <div className="pt-4 border-t border-gray-700 animate-slide-up">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Добавить (Вторичные):</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                        {SUGGESTED_SUPPLEMENTS.filter(s => !plan.supplementStack.includes(s)).map((s, i) => (
                            <button 
                                key={i}
                                onClick={() => addVitamin(s)}
                                className="text-xs bg-gray-800 border border-dashed border-gray-600 hover:border-neon-lime hover:text-neon-lime text-gray-400 px-2 py-1 rounded-md transition-all active:scale-95"
                            >
                                + {s}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <input 
                            type="text" 
                            value={newVitamin}
                            onChange={(e) => setNewVitamin(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addVitamin(newVitamin)}
                            placeholder="Свой вариант..."
                            className="flex-1 bg-gray-900 border border-gray-600 text-white text-sm rounded-lg px-3 py-2 outline-none focus:border-neon-lime transition-colors"
                        />
                        <button onClick={() => addVitamin(newVitamin)} className="bg-gray-700 hover:bg-neon-lime p-2 rounded-lg text-white transition-all active:scale-95"><Plus size={16}/></button>
                    </div>
                </div>
            )}
          </div>

          {/* Diet & Water Grid */}
          <div className={`grid ${plan.includeMealPlan ? 'grid-cols-2' : 'grid-cols-1'} gap-4 transition-all duration-700 delay-200 transform ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
             {/* Water */}
             <div className="glass-panel rounded-2xl p-5 hover:border-neon-cyan transition-colors group">
                <div className="flex items-center gap-2 mb-2 text-neon-cyan">
                  <Droplet size={18} className="group-hover:drop-shadow-[0_0_5px_rgba(0,243,255,0.8)] transition-all" />
                  <span className="text-xs uppercase font-bold tracking-wider">Вода</span>
                </div>
                <p className="text-2xl font-display font-bold text-white">{plan.waterIntake} <span className="text-sm font-sans text-gray-500">мл</span></p>
             </div>

             {/* Diet - Clickable */}
             {plan.includeMealPlan && (
                <button 
                    onClick={() => setShowDietModal(true)}
                    className="glass-panel rounded-2xl p-5 text-left group hover:border-neon-lime transition-all active:scale-95 hover:shadow-lg"
                >
                    <div className="flex items-center justify-between mb-2 text-neon-lime">
                    <div className="flex items-center gap-2">
                        <Utensils size={18} className="group-hover:drop-shadow-[0_0_5px_rgba(204,255,0,0.8)] transition-all" />
                        <span className="text-xs uppercase font-bold tracking-wider">Питание</span>
                    </div>
                    <Edit3 size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm font-bold text-white leading-tight mb-1">{plan.dietType}</p>
                    <span className="text-[10px] text-gray-500 flex items-center gap-1 group-hover:text-neon-lime transition-colors">
                        Настроить меню <ChevronRight size={10} />
                    </span>
                </button>
             )}
          </div>

          <div className={`transition-all duration-700 delay-300 transform ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <button 
                onClick={onConfirm}
                className="w-full mt-4 bg-neon-lime text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-white hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_rgba(204,255,0,0.4)] hover:shadow-[0_0_40px_rgba(204,255,0,0.6)]"
            >
                Принять и Начать
            </button>
          </div>

        </div>
      </div>

      {/* --- DIET MODAL --- */}
      {showDietModal && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
              {/* Backdrop */}
              <div 
                className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fade-in" 
                onClick={() => setShowDietModal(false)}
              ></div>
              
              {/* Modal Content */}
              <div className="relative w-full max-w-md bg-[#0B0C10] rounded-t-3xl sm:rounded-2xl border-t sm:border border-gray-700 shadow-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
                  <div className="sticky top-0 bg-[#0B0C10]/95 backdrop-blur-md p-4 border-b border-gray-800 flex justify-between items-center z-10">
                      <h3 className="text-xl font-display font-bold text-white">Меню на день</h3>
                      <button onClick={() => setShowDietModal(false)} className="p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors active:scale-90">
                          <X size={20} />
                      </button>
                  </div>

                  <div className="p-4 space-y-6 pb-20">
                      {plan.meals.map((meal, mIdx) => (
                          <div key={meal.id} className="bg-[#1F2833] rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-500 transition-colors">
                              <div className="p-4 bg-gray-800/50 border-b border-gray-800 flex justify-between items-start gap-4">
                                  <h4 className="text-white font-bold text-lg leading-tight">{meal.name}</h4>
                                  <span className="text-xs text-black font-bold bg-neon-lime px-2 py-1 rounded shadow-lg shadow-neon-lime/20 flex items-center gap-1 whitespace-nowrap">
                                     {Math.round(meal.calories)} ккал
                                  </span>
                              </div>
                              
                              <div className="p-4">
                                  <div className="flex justify-between items-center mb-2">
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Состав</p>
                                    <button 
                                        onClick={() => setActiveMealId(activeMealId === meal.id ? null : meal.id)}
                                        className="text-[10px] text-neon-lime hover:text-white hover:underline transition-colors"
                                    >
                                        {activeMealId === meal.id ? 'Закрыть редактор' : 'Изменить состав'}
                                    </button>
                                  </div>

                                  <div className="flex flex-wrap gap-2">
                                      {meal.ingredients.map((ing, iIdx) => (
                                          <span key={iIdx} className="inline-flex items-center gap-1 bg-gray-900 border border-gray-600 px-2 py-1 rounded text-sm text-gray-300 hover:border-gray-500 transition-colors">
                                              {ing}
                                              {activeMealId === meal.id && (
                                                  <button onClick={() => removeIngredient(meal.id, iIdx)} className="hover:text-red-400 ml-1 transition-colors"><X size={12}/></button>
                                              )}
                                          </span>
                                      ))}
                                      
                                      {activeMealId === meal.id && (
                                           <div className="w-full mt-2 p-3 bg-gray-900/50 rounded-lg border border-gray-700 animate-slide-up">
                                              <p className="text-[10px] text-gray-500 mb-2 uppercase">Добавить (+ ккал):</p>
                                              <div className="flex flex-wrap gap-2 mb-3">
                                                  {SUGGESTED_INGREDIENTS.filter(ing => !meal.ingredients.includes(ing.name)).map((s, i) => (
                                                      <button 
                                                          key={i}
                                                          onClick={() => addIngredient(meal.id, s.name)}
                                                          className="text-[10px] bg-gray-800 border border-dashed border-gray-600 hover:border-neon-lime hover:text-neon-lime text-gray-400 px-2 py-1 rounded transition-all active:scale-95 flex items-center gap-1"
                                                      >
                                                          + {s.name} <span className="opacity-50 text-[8px]">{s.cal}</span>
                                                      </button>
                                                  ))}
                                              </div>
                                              
                                              <div className="flex gap-2">
                                                <input 
                                                    autoFocus
                                                    type="text" 
                                                    className="flex-1 bg-gray-700 text-white text-xs px-2 py-1.5 rounded outline-none border border-neon-lime focus:ring-1 focus:ring-neon-lime transition-all"
                                                    placeholder="Свой продукт (примерно +50 ккал)..."
                                                    value={newIngredient}
                                                    onChange={(e) => setNewIngredient(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && addIngredient(meal.id, newIngredient)}
                                                />
                                                <button onClick={() => addIngredient(meal.id, newIngredient)} className="bg-neon-lime hover:bg-white text-black p-1.5 rounded transition-all active:scale-90"><Plus size={14}/></button>
                                              </div>
                                           </div>
                                      )}
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      )}
    </>
  );
};