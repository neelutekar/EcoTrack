import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEco } from '../context/EcoContext';
import ScoreCard from '../components/ScoreCard';
import EmissionBreakdown from '../components/EmissionBreakdown';
import ForecastChart from '../components/ForecastChart';
import SuggestionCard from '../components/SuggestionCard';
import OffsetBox from '../components/OffsetBox';

// ─── MOCK DATA — use this while backend isn't ready ───
const MOCK_RESULTS = {
    score: 63,
    monthly_co2: 312,
    yearly_co2: 3744,
    breakdown: { electricity: 106, car: 87, flights: 56, diet: 44, lpg: 19 },
    suggestions: [
        "💡 Switch to public transport twice a week. You currently drive ~800km/month. Reducing car use by 30% saves approximately 168 kg CO₂/year — equivalent to planting 8 trees.",
        "🥗 Reduce meat consumption to 4 days/week. Cutting meat 3 days a week could reduce your food emissions by 22%, saving ~112 kg CO₂/year.",
        "⚡ Replace conventional bulbs with LED throughout your home. This reduces electricity use by ~15%, saving ~46 kg CO₂/year and approximately ₹1,200 on your annual bill.",
    ],
    forecast: [312, 318, 315, 320, 325, 330, 328, 335, 340, 338, 342, 350],
};

function ResultsDashboard() {
    const navigate = useNavigate();
    const { results } = useEco();

    // Use mock data if backend not connected yet
    const data = results || MOCK_RESULTS;

    const handleShare = () => {
        const text = `My EcoTrack AI Carbon Score: ${data.score}/100 🌿\nYearly CO₂: ${(data.yearly_co2 / 1000).toFixed(1)} tonnes\nCalculate yours at EcoTrack AI!`;
        navigator.clipboard.writeText(text);
        alert('Score copied to clipboard! Share it anywhere 🌱');
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-green-900">Your Results</h1>
                <div className="flex gap-3">
                    <button
                        onClick={handleShare}
                        className="px-4 py-2 border border-green-600 text-green-700 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium"
                    >
                        Share Score 📤
                    </button>
                    <button
                        onClick={() => navigate('/calculate')}
                        className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors text-sm font-medium"
                    >
                        Recalculate
                    </button>
                </div>
            </div>

            <div className="space-y-6">
                <ScoreCard
                    score={data.score}
                    monthly_co2={data.monthly_co2}
                    yearly_co2={data.yearly_co2}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <EmissionBreakdown breakdown={data.breakdown} />
                    <OffsetBox yearly_co2={data.yearly_co2} />
                </div>
                <ForecastChart forecast={data.forecast} />
                <SuggestionCard suggestions={data.suggestions} />
            </div>
        </div>
    );
}

export default ResultsDashboard;