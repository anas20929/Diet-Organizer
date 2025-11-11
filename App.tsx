
import React, { useState } from 'react';
import { GENDERS, ACTIVITY_LEVELS, HEALTH_GOALS } from './constants';
import type { UserData, DietPlan, Gender, ActivityLevel, HealthGoal } from './types';
import { generateDietPlan } from './services/geminiService';
import LoadingSpinner from './components/LoadingSpinner';
import DietPlanDisplay from './components/DietPlanDisplay';
import { UserIcon, RulerIcon, ScaleIcon, TargetIcon } from './components/IconComponents';

const App: React.FC = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<UserData>({
        age: '30',
        gender: 'Male',
        height: '180',
        weight: '75',
        activityLevel: 'Moderately Active',
        healthGoal: 'Maintain Weight',
        preferences: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [plan, setPlan] = useState<DietPlan | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleNext = () => setStep(s => s + 1);
    const handlePrev = () => setStep(s => s - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setPlan(null);
        try {
            const result = await generateDietPlan(formData);
            setPlan(result);
        } catch (err: any) {
            setError(err.message || "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleReset = () => {
        setPlan(null);
        setError(null);
        setStep(1);
    }

    const renderForm = () => {
        const totalSteps = 3;
        const progress = (step / totalSteps) * 100;

        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
                <div className="w-full max-w-2xl bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-10 border border-slate-700">
                    <h1 className="text-center text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500 mb-2">Create Your Diet Plan</h1>
                    <p className="text-center text-slate-400 mb-6">Tell us a bit about yourself to get started.</p>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-slate-700 rounded-full h-2.5 mb-8">
                      <div className="bg-gradient-to-r from-cyan-500 to-teal-500 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.3s ease-in-out' }}></div>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {step === 1 && (
                            <section className="animate-fade-in space-y-4">
                                <h2 className="text-xl font-semibold text-white">Personal Details</h2>
                                <InputGroup icon={<UserIcon />} label="Age" name="age" type="number" value={formData.age} onChange={handleInputChange} />
                                <SelectGroup icon={<UserIcon />} label="Gender" name="gender" value={formData.gender} onChange={handleInputChange} options={GENDERS} />
                                <InputGroup icon={<RulerIcon />} label="Height (cm)" name="height" type="number" value={formData.height} onChange={handleInputChange} />
                                <InputGroup icon={<ScaleIcon />} label="Weight (kg)" name="weight" type="number" value={formData.weight} onChange={handleInputChange} />
                            </section>
                        )}
                        {step === 2 && (
                            <section className="animate-fade-in space-y-4">
                                <h2 className="text-xl font-semibold text-white">Lifestyle & Goals</h2>
                                <SelectGroup icon={<TargetIcon />} label="Activity Level" name="activityLevel" value={formData.activityLevel} onChange={handleInputChange} options={ACTIVITY_LEVELS} />
                                <RadioGroup label="What's your main goal?" name="healthGoal" currentValue={formData.healthGoal} options={HEALTH_GOALS} onChange={handleInputChange}/>
                            </section>
                        )}
                        {step === 3 && (
                             <section className="animate-fade-in space-y-4">
                                <h2 className="text-xl font-semibold text-white">Food Preferences</h2>
                                <div>
                                    <label htmlFor="preferences" className="block text-sm font-medium text-slate-300 mb-2">
                                        List any dietary preferences, allergies, or foods you dislike (e.g., vegetarian, no nuts, dislike mushrooms).
                                    </label>
                                    <textarea
                                        id="preferences"
                                        name="preferences"
                                        rows={4}
                                        value={formData.preferences}
                                        onChange={handleInputChange}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                                        placeholder="e.g., Lactose intolerant, love spicy food, no seafood"
                                    />
                                </div>
                            </section>
                        )}
                        
                        <div className="flex justify-between pt-4">
                            {step > 1 ? (
                                <button type="button" onClick={handlePrev} className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">Back</button>
                            ) : <div></div>}
                            {step < 3 ? (
                                <button type="button" onClick={handleNext} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">Next</button>
                            ) : (
                                <button type="submit" className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">Generate Plan</button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    if (isLoading) return <LoadingSpinner />;
    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <h2 className="text-2xl font-bold text-red-500">An Error Occurred</h2>
            <p className="mt-2 text-slate-300">{error}</p>
            <button onClick={handleReset} className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                Try Again
            </button>
        </div>
    );
    if (plan) return <DietPlanDisplay plan={plan} onReset={handleReset} />;

    return renderForm();
};

// Sub-components for forms
const InputGroup: React.FC<{icon: React.ReactNode, label: string, name: string, type: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({icon, label, name, type, value, onChange}) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-300">{label}</label>
        <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">{icon}</div>
            <input type={type} name={name} id={name} value={value} onChange={onChange} required className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 p-3 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition" />
        </div>
    </div>
);

const SelectGroup: React.FC<{icon: React.ReactNode, label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: string[]}> = ({icon, label, name, value, onChange, options}) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-300">{label}</label>
        <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">{icon}</div>
            <select id={name} name={name} value={value} onChange={onChange} className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 p-3 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition appearance-none">
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
        </div>
    </div>
);

const RadioGroup: React.FC<{label: string, name: string, currentValue: string, options: string[], onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({label, name, currentValue, options, onChange}) => (
    <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {options.map(opt => (
                <label key={opt} className={`cursor-pointer p-3 text-center rounded-lg border transition-all duration-200 ${currentValue === opt ? 'bg-cyan-500 border-cyan-400 text-white shadow-lg' : 'bg-slate-700 border-slate-600 hover:bg-slate-600'}`}>
                    <input type="radio" name={name} value={opt} checked={currentValue === opt} onChange={onChange} className="sr-only"/>
                    <span className="font-medium">{opt}</span>
                </label>
            ))}
        </div>
    </div>
);


export default App;
