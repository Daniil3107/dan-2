import React, { useState } from 'react';
import { SplashScreen, Onboarding, StreakSuccess, PathSelection, PlanPreference, PlanGeneration, PlanSummary } from './components/WelcomeViews';
import { Dashboard } from './components/Dashboard';
import { AppView, UserProfile, PathType, GeneratedPlan, Meal } from './types';

// --- Logic Helpers ---

// Expanded Meal Library for better visuals
const MEAL_LIBRARY: Record<string, {name: string}[]> = {
    biohacker_bk: [
        { name: 'Био-Омлет "Bulletproof"' },
        { name: 'Кето-Яичница с Авокадо' }
    ],
    biohacker_lunch: [
        { name: 'Стейк Рибай с маслом Гхи' },
        { name: 'Лосось на гриле со спаржей' }
    ],
    biohacker_dinner: [
        { name: 'Костный Бульон' },
        { name: 'Салат с печенью трески' }
    ],
    balance_bk: [
        { name: 'Овсянка с ягодами' },
        { name: 'Тост с авокадо и яйцом' }
    ],
    balance_lunch: [
        { name: 'Боул с киноа и курицей' },
        { name: 'Индейка с бурым рисом' }
    ],
    balance_dinner: [
        { name: 'Белая рыба с овощами' },
        { name: 'Греческий салат с креветками' }
    ],
    zen_bk: [
        { name: 'Зеленый Смузи-Боул' },
        { name: 'Чиа-пудинг на кокосовом молоке' }
    ],
    zen_lunch: [
        { name: 'Средиземноморский салат' },
        { name: 'Крем-суп из тыквы' }
    ],
    zen_dinner: [
        { name: 'Паста с цукини' },
        { name: 'Запеченные овощи' }
    ]
};

const calculateCalories = (profile: UserProfile, path: PathType): number => {
    const w = parseInt(profile.weight) || 70;
    const h = parseInt(profile.height) || 175;
    const a = parseInt(profile.age) || 25;

    // Mifflin-St Jeor Equation (simplified for unisex baseline, leaning slightly male for "Biohacker" vibe context or average)
    // BMR = 10W + 6.25H - 5A + 5
    let bmr = (10 * w) + (6.25 * h) - (5 * a) + 5;

    // Activity Multipliers based on Path vibe
    let multiplier = 1.2; // Sedentary default
    if (path === 'zen') multiplier = 1.3; // Light activity
    if (path === 'balance') multiplier = 1.5; // Moderate
    if (path === 'biohacker') multiplier = 1.6; // High Performance

    return Math.round(bmr * multiplier);
};

// Helper to scale portion description strings based on size
const scaleIngredient = (baseName: string, baseQty: number, unit: string, factor: number): string => {
    const newQty = Math.round(baseQty * factor);
    return `${baseName} (${newQty}${unit})`;
};

const generateInitialPlan = (profile: UserProfile, path: PathType): GeneratedPlan => {
  const weight = parseInt(profile.weight) || 70;
  const water = Math.round(weight * 33); // 33ml per kg is standard
  const dailyCalories = calculateCalories(profile, path);
  
  // Calorie distribution: Breakfast 25%, Lunch 40%, Dinner 35%
  const calBreakfast = Math.round(dailyCalories * 0.25);
  const calLunch = Math.round(dailyCalories * 0.40);
  const calDinner = Math.round(dailyCalories * 0.35);

  // Size Factor (Reference: 75kg male = 1.0)
  const sizeFactor = weight / 75; 
  const proteinFactor = sizeFactor > 1.2 ? 1.5 : sizeFactor < 0.8 ? 0.8 : 1.0;

  let stack = ['Витамин D3', 'Магний (Глицинат)'];
  let meals: Meal[] = [];

  const includeMeals = profile.includeMealPlan !== false; // Default true if undefined

  if (includeMeals) {
      // --- BIOHACKER PATH (KETO / PALEO / HIGH FAT) ---
      if (path === 'biohacker') {
        stack.push('Креатин Моногидрат', 'L-Теанин', 'Омега-3 (High DHA)', 'MCT Oil');
        
        meals = [
          {
            id: '1',
            name: MEAL_LIBRARY.biohacker_bk[0].name,
            calories: calBreakfast,
            ingredients: [
                proteinFactor > 1.2 ? 'Яйца органические (4 шт)' : 'Яйца органические (3 шт)', 
                'Авокадо Хасс (1/2)', 
                'Масло МСТ (1 ст.л.)', 
                'Шпинат'
            ]
          },
          {
            id: '2',
            name: MEAL_LIBRARY.biohacker_lunch[0].name,
            calories: calLunch,
            ingredients: [
                scaleIngredient('Стейк Рибай', 200, 'г', proteinFactor), 
                'Брокколи на пару', 
                'Масло Гхи', 
                'Гималайская соль'
            ]
          },
          {
            id: '3',
            name: MEAL_LIBRARY.biohacker_dinner[0].name,
            calories: calDinner,
            ingredients: [
                'Костный бульон (говяжий)', 
                'Куркума', 
                'Кинза', 
                proteinFactor > 1 ? 'Куриное филе отварное' : 'Семена льна'
            ]
          }
        ];

      // --- BALANCE PATH (BALANCED MACROS) ---
      } else if (path === 'balance') {
        stack.push('Омега-3', 'Цинк Пиколинат', 'Витамин C');
        
        meals = [
          {
            id: '1',
            name: MEAL_LIBRARY.balance_bk[0].name,
            calories: calBreakfast,
            ingredients: [
                scaleIngredient('Геркулес монастырский', 60, 'г', sizeFactor),
                'Черника/Голубика', 
                'Миндаль', 
                'Мед (1 ч.л.)'
            ]
          },
          {
            id: '2',
            name: MEAL_LIBRARY.balance_lunch[0].name,
            calories: calLunch,
            ingredients: [
                scaleIngredient('Куриное филе', 150, 'г', proteinFactor),
                scaleIngredient('Киноа отварная', 100, 'г', sizeFactor),
                'Авокадо', 
                'Томаты Черри'
            ]
          },
          {
            id: '3',
            name: MEAL_LIBRARY.balance_dinner[0].name,
            calories: calDinner,
            ingredients: [
                scaleIngredient('Треска/Тилапия', 200, 'г', proteinFactor), 
                'Спаржа', 
                'Лимонный сок', 
                'Оливковое масло'
            ]
          }
        ];

      // --- ZEN PATH (LIGHT / VEG FOCUS / DIGESTIBLE) ---
      } else {
        stack.push('Мелатонин (при необходимости)', 'B-Комплекс', 'Магний Треонат');
        
        meals = [
          {
            id: '1',
            name: MEAL_LIBRARY.zen_bk[0].name,
            calories: calBreakfast,
            ingredients: [
                'Банан', 
                'Шпинат', 
                'Киви', 
                'Гранола без сахара',
                'Семена Чиа'
            ]
          },
          {
            id: '2',
            name: MEAL_LIBRARY.zen_lunch[0].name,
            calories: calLunch,
            ingredients: [
                'Микс салата', 
                scaleIngredient('Куриная грудка', 120, 'г', proteinFactor), 
                'Оливки Каламата', 
                'Фета',
                'Оливковое масло Extra Virgin'
            ]
          },
          {
            id: '3',
            name: MEAL_LIBRARY.zen_dinner[0].name,
            calories: calDinner,
            ingredients: [
                scaleIngredient('Паста', 70, 'г', sizeFactor),
                'Цукини гриль', 
                'Болгарский перец', 
                'Томатный соус (домашний)'
            ]
          }
        ];
      }
  } else {
      // If meal plan is disabled, just add specific biohacking supplements
      stack.push('Электролиты', 'Мультивитамины');
  }
  
  const diets = {
      zen: 'Интуитивное питание',
      balance: 'Сбалансированный рацион',
      biohacker: 'Кето / Низкоуглеводная'
  }

  return {
    waterIntake: water,
    supplementStack: stack,
    dietType: diets[path],
    meals: meals,
    includeMealPlan: includeMeals
  };
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('splash');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [selectedPath, setSelectedPath] = useState<PathType | null>(null);
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);

  const handleSplashComplete = () => {
    setCurrentView('onboarding');
  };

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentView('path-selection');
  };

  const handlePathSelect = (path: PathType) => {
    setSelectedPath(path);
    setCurrentView('plan-preference');
  };

  const handlePlanPreferenceSelect = (includeMeals: boolean) => {
      if (userProfile) {
          setUserProfile({ ...userProfile, includeMealPlan: includeMeals });
          setCurrentView('generating');
      }
  };

  const handleGenerationComplete = () => {
    if (userProfile && selectedPath) {
        setPlan(generateInitialPlan(userProfile, selectedPath));
        setCurrentView('summary');
    }
  };

  // Update plan when edited in summary
  const handlePlanUpdate = (updatedPlan: GeneratedPlan) => {
      setPlan(updatedPlan);
      // Stay on summary view until confirmed
  };

  const handleSummaryConfirmed = () => {
      // Show streak animation after confirming the plan, before dashboard
      setCurrentView('streak-success');
  };

  const handleStreakContinue = () => {
      setCurrentView('dashboard');
  };

  const handleEdit = () => {
      setCurrentView('onboarding');
  };

  return (
    <div className="bg-[#050505] min-h-screen font-sans text-gray-100 selection:bg-neon-lime selection:text-black">
      {currentView === 'splash' && <SplashScreen onComplete={handleSplashComplete} />}
      
      {currentView === 'onboarding' && (
        <Onboarding 
            onComplete={handleOnboardingComplete} 
            onBack={plan ? () => setCurrentView('dashboard') : undefined}
            initialData={userProfile || undefined}
        />
      )}
      
      {currentView === 'path-selection' && (
        <PathSelection 
            onSelect={handlePathSelect} 
            onBack={() => setCurrentView('onboarding')}
        />
      )}
      
      {currentView === 'plan-preference' && (
        <PlanPreference 
            onSelect={handlePlanPreferenceSelect} 
            onBack={() => setCurrentView('path-selection')}
        />
      )}
      
      {currentView === 'generating' && userProfile && selectedPath && (
        <PlanGeneration 
            path={selectedPath} 
            onComplete={handleGenerationComplete} 
        />
      )}

      {currentView === 'summary' && plan && (
          <PlanSummary 
            plan={plan} 
            onUpdate={handlePlanUpdate}
            onConfirm={handleSummaryConfirmed} 
            onBack={() => setCurrentView('plan-preference')}
          />
      )}

      {currentView === 'streak-success' && <StreakSuccess onContinue={handleStreakContinue} />}
      
      {currentView === 'dashboard' && userProfile && selectedPath && plan && (
        <Dashboard 
            userProfile={userProfile} 
            path={selectedPath} 
            plan={plan}
            onEdit={handleEdit}
        />
      )}
    </div>
  );
};

export default App;