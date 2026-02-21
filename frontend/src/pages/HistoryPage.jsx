import React, { useEffect, useState } from 'react';
import { getHistory } from '../api/ecoApi';

function HistoryPage() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getHistory()
            .then(setHistory)
            .catch(() => setHistory([]))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="text-center py-20 text-gray-400">Loading history...</div>;

    if (history.length === 0) {
        return (
            <div className="text-center py-20">
                <div className="text-5xl mb-4">📭</div>
                <p className="text-gray-500">No history yet. Calculate your footprint first!</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-green-900 mb-8">Your History</h1>
            <div className="space-y-4">
                {history.map((entry, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <div className="font-semibold text-gray-800">{entry.date}</div>
                            <div className="text-sm text-gray-500">Monthly CO₂: {entry.monthly_co2} kg</div>
                        </div>
                        <div className="text-right">
                            <div className={`text-2xl font-bold ${entry.score >= 80 ? 'text-green-600' : entry.score >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                                {entry.score}
                            </div>
                            <div className="text-xs text-gray-400">/ 100</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default HistoryPage;