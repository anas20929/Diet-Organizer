
import React from 'react';

const LoadingSpinner: React.FC = () => {
    const messages = [
        "Calculating your optimal calorie intake...",
        "Crafting delicious meal combinations...",
        "Balancing macronutrients for your goals...",
        "Consulting with our virtual nutritionists...",
        "Finalizing your personalized plan..."
    ];
    const [messageIndex, setMessageIndex] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % messages.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [messages.length]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <svg
                className="w-16 h-16 animate-spin text-cyan-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
            >
                <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                ></circle>
                <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
            </svg>
            <h2 className="mt-6 text-xl font-semibold text-white">Generating Your Plan</h2>
            <p className="mt-2 text-slate-300 transition-opacity duration-500">{messages[messageIndex]}</p>
        </div>
    );
};

export default LoadingSpinner;
