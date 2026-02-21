import React from 'react';

function SuggestionCard({ suggestions }) {
    const icons = ['💡', '🚌', '🥗'];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🤖 AI-Powered Suggestions</h3>
            <div className="space-y-4">
                {suggestions.map((tip, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
                        <div className="text-2xl">{icons[i]}</div>
                        <p className="text-gray-700 text-sm leading-relaxed">{tip}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SuggestionCard;