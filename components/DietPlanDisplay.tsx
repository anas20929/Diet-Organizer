
import React, { useState } from 'react';
import type { DietPlan, DailyPlan } from '../types';
import { ChevronDownIcon } from './IconComponents';

interface DietPlanDisplayProps {
  plan: DietPlan;
  onReset: () => void;
}

const MealCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
    <div className="bg-slate-700/50 p-4 rounded-lg">
        <h4 className="font-semibold text-cyan-300">{title}</h4>
        <p className="text-slate-300 text-sm mt-1">{description}</p>
    </div>
);

const DailyPlanCard: React.FC<{ dailyPlan: DailyPlan; index: number; activeIndex: number | null; onToggle: (index: number) => void }> = ({ dailyPlan, index, activeIndex, onToggle }) => {
    const isOpen = index === activeIndex;

    return (
        <div className="border border-slate-700 rounded-lg overflow-hidden bg-slate-800 shadow-lg">
            <button
                onClick={() => onToggle(index)}
                className="w-full flex justify-between items-center p-4 text-left"
            >
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
                    <h3 className="text-lg font-bold text-white">{dailyPlan.day}</h3>
                    <div className="flex space-x-3 text-xs text-slate-400 mt-1 sm:mt-0">
                        <span>🔥 {dailyPlan.dailyTotals.calories} kcal</span>
                        <span>💪 {dailyPlan.dailyTotals.protein}g P</span>
                        <span>🍞 {dailyPlan.dailyTotals.carbs}g C</span>
                        <span>🥑 {dailyPlan.dailyTotals.fat}g F</span>
                    </div>
                </div>
                <ChevronDownIcon />
            </button>
            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
                <div className="p-4 border-t border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-4">
                   <MealCard title="Breakfast" description={dailyPlan.meals.breakfast} />
                   <MealCard title="Lunch" description={dailyPlan.meals.lunch} />
                   <MealCard title="Dinner" description={dailyPlan.meals.dinner} />
                   <MealCard title="Snack 1" description={dailyPlan.meals.snack1} />
                   <MealCard title="Snack 2" description={dailyPlan.meals.snack2} />
                </div>
            </div>
        </div>
    );
};

const DietPlanDisplay: React.FC<DietPlanDisplayProps> = ({ plan, onReset }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">Your Personalized Diet Plan</h1>
            <p className="mt-2 text-slate-300">Here is your 7-day meal plan. Tap on a day to see the details.</p>
        </div>
        
        <div className="space-y-4">
            {plan.weeklyPlan.map((dailyPlan, index) => (
                <DailyPlanCard 
                    key={dailyPlan.day}
                    dailyPlan={dailyPlan}
                    index={index}
                    activeIndex={activeIndex}
                    onToggle={toggleAccordion}
                />
            ))}
        </div>

        <div className="mt-8 text-center">
            <button
                onClick={onReset}
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
            >
                Create a New Plan
            </button>
        </div>
    </div>
  );
};

export default DietPlanDisplay;
