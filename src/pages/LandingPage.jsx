import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">

            {/* Hero Section */}
            <div className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
                <div className="text-6xl mb-6">🌍</div>
                <h1 className="text-5xl font-bold text-green-900 mb-4">
                    Know Your Carbon Footprint
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    EcoTrack AI calculates your personal CO₂ emissions using AI and
                    gives you smart, personalized suggestions to reduce them.
                </p>
                <button
                    onClick={() => navigate('/calculate')}
                    className="bg-green-700 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-green-800 transition-colors shadow-lg"
                >
                    Calculate My Footprint →
                </button>
            </div>

            {/* Stats Bar */}
            <div className="bg-green-800 text-white py-6">
                <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
                    <div>
                        <div className="text-3xl font-bold">1.9T</div>
                        <div className="text-green-200 text-sm">Average Indian CO₂/year</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold">4.7T</div>
                        <div className="text-green-200 text-sm">Global average CO₂/year</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold">2 min</div>
                        <div className="text-green-200 text-sm">To calculate yours</div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-4xl mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center text-green-900 mb-12">
                    What You Get
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: '📊', title: 'Carbon Score', desc: 'A score out of 100 showing how eco-friendly your lifestyle is' },
                        { icon: '🤖', title: 'AI Suggestions', desc: 'GPT-powered personalized tips with exact CO₂ savings calculated' },
                        { icon: '📈', title: '12-Month Forecast', desc: 'See where your emissions are heading and how to change the trend' },
                    ].map((f) => (
                        <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm border border-green-100 text-center">
                            <div className="text-4xl mb-4">{f.icon}</div>
                            <h3 className="text-lg font-bold text-green-900 mb-2">{f.title}</h3>
                            <p className="text-gray-600 text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default LandingPage;