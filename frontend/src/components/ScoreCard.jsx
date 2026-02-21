import React from 'react';

function ScoreCard({ score, monthly_co2, yearly_co2 }) {
    const getColor = () => {
        if (score >= 80) return { ring: 'text-green-600', bg: 'bg-green-50', label: '🌿 Eco Champion', badge: 'bg-green-100 text-green-800' };
        if (score >= 50) return { ring: 'text-yellow-500', bg: 'bg-yellow-50', label: '⚡ Moderate Emitter', badge: 'bg-yellow-100 text-yellow-800' };
        return { ring: 'text-red-500', bg: 'bg-red-50', label: '🔥 High Emitter', badge: 'bg-red-100 text-red-800' };
    };

    const colors = getColor();
    const INDIA_AVG = 1900; // kg per year

    return (
        <div className={`rounded-2xl p-8 ${colors.bg} border border-gray-100 text-center`}>
            {/* Score Circle */}
            <div className="relative inline-flex items-center justify-center w-36 h-36 mb-4">
                <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                    <circle
                        cx="60" cy="60" r="50" fill="none"
                        stroke={score >= 80 ? '#16a34a' : score >= 50 ? '#f59e0b' : '#ef4444'}
                        strokeWidth="10"
                        strokeDasharray={`${(score / 100) * 314} 314`}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute text-center">
                    <div className={`text-3xl font-bold ${colors.ring}`}>{score}</div>
                    <div className="text-xs text-gray-500">/ 100</div>
                </div>
            </div>

            {/* Badge */}
            <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${colors.badge} mb-6`}>
                {colors.label}
            </span>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-2">
                <div className="bg-white rounded-xl p-3">
                    <div className="text-2xl font-bold text-gray-800">{monthly_co2} kg</div>
                    <div className="text-xs text-gray-500 mt-1">Monthly CO₂</div>
                </div>
                <div className="bg-white rounded-xl p-3">
                    <div className="text-2xl font-bold text-gray-800">{(yearly_co2 / 1000).toFixed(1)}T</div>
                    <div className="text-xs text-gray-500 mt-1">Yearly CO₂</div>
                </div>
                <div className="bg-white rounded-xl p-3">
                    <div className={`text-2xl font-bold ${yearly_co2 > INDIA_AVG ? 'text-red-500' : 'text-green-600'}`}>
                        {yearly_co2 > INDIA_AVG ? '+' : ''}{((yearly_co2 - INDIA_AVG) / 10).toFixed(0)}%
                    </div>
                    <div className="text-xs text-gray-500 mt-1">vs India avg</div>
                </div>
            </div>
        </div>
    );
}

export default ScoreCard;