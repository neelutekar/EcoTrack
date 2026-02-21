import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateEmissions, getSuggestions, getForecast } from '../api/ecoApi';
import { useEco } from '../context/EcoContext';
import { v4 as uuidv4 } from 'uuid';

// Install uuid: npm install uuid

function InputForm() {
    const navigate = useNavigate();
    const { setResults, setFormData } = useEco();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [form, setForm] = useState({
        electricity_kwh: '',
        car_km: '',
        fuel_type: 'petrol',
        flight_hours: '',
        diet: 'non-veg',
        lpg_cylinders: '',
        people_in_house: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleDiet = (diet) => {
        setForm({ ...form, diet });
    };

    const handleSubmit = async () => {
        // Basic validation
        if (!form.electricity_kwh || !form.people_in_house) {
            setError('Please fill in at least electricity usage and household size.');
            return;
        }

        setError('');
        setLoading(true);

        // Save a user ID so history works
        if (!localStorage.getItem('eco_user_id')) {
            localStorage.setItem('eco_user_id', uuidv4());
        }

        try {
            // Call all 3 APIs in parallel for speed
            const [emissionData, suggestionData, forecastData] = await Promise.all([
                calculateEmissions(form),
                getSuggestions(form),
                getForecast(form),
            ]);

            setFormData(form);
            setResults({ ...emissionData, suggestions: suggestionData, forecast: forecastData });
            navigate('/results');
        } catch (err) {
            setError('Could not connect to the server. Make sure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const dietOptions = [
        { value: 'vegan', label: '🌱 Vegan' },
        { value: 'veg', label: '🥗 Vegetarian' },
        { value: 'occasional', label: '🍗 Occasional Meat' },
        { value: 'non-veg', label: '🥩 Non-Vegetarian' },
    ];

    return (
        <div className="max-w-2xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-green-900 mb-2">Calculate Your Footprint</h1>
            <p className="text-gray-500 mb-8">Takes about 2 minutes. Be as accurate as you can.</p>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            {/* Section 1: Electricity */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-4">
                <h2 className="text-lg font-bold text-green-800 mb-4">⚡ Electricity</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Monthly Usage (kWh)
                        </label>
                        <input
                            type="number"
                            name="electricity_kwh"
                            value={form.electricity_kwh}
                            onChange={handleChange}
                            placeholder="e.g. 150"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        <p className="text-xs text-gray-400 mt-1">Check your electricity bill</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            People in House
                        </label>
                        <input
                            type="number"
                            name="people_in_house"
                            value={form.people_in_house}
                            onChange={handleChange}
                            placeholder="e.g. 4"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                </div>
            </div>

            {/* Section 2: Travel */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-4">
                <h2 className="text-lg font-bold text-green-800 mb-4">🚗 Travel</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Car km/month</label>
                        <input
                            type="number"
                            name="car_km"
                            value={form.car_km}
                            onChange={handleChange}
                            placeholder="e.g. 500"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Type</label>
                        <select
                            name="fuel_type"
                            value={form.fuel_type}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        >
                            <option value="petrol">Petrol</option>
                            <option value="diesel">Diesel</option>
                            <option value="electric">Electric</option>
                            <option value="none">No Car</option>
                        </select>
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Flight hours/year (total)
                        </label>
                        <input
                            type="number"
                            name="flight_hours"
                            value={form.flight_hours}
                            onChange={handleChange}
                            placeholder="e.g. 6"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                </div>
            </div>

            {/* Section 3: Diet */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-4">
                <h2 className="text-lg font-bold text-green-800 mb-4">🍽️ Diet</h2>
                <div className="grid grid-cols-2 gap-3">
                    {dietOptions.map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => handleDiet(opt.value)}
                            className={`py-3 px-4 rounded-xl border-2 font-medium transition-all ${form.diet === opt.value
                                    ? 'border-green-600 bg-green-50 text-green-800'
                                    : 'border-gray-200 text-gray-600 hover:border-green-300'
                                }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Section 4: Cooking */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
                <h2 className="text-lg font-bold text-green-800 mb-4">🔥 Cooking (LPG)</h2>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        LPG cylinders per month
                    </label>
                    <input
                        type="number"
                        name="lpg_cylinders"
                        value={form.lpg_cylinders}
                        onChange={handleChange}
                        placeholder="e.g. 1 (leave 0 if not using LPG)"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                </div>
            </div>

            {/* Submit */}
            <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-green-700 text-white py-4 rounded-xl text-lg font-bold hover:bg-green-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {loading ? '⏳ Calculating with AI...' : '🌿 Calculate My Carbon Footprint'}
            </button>
        </div>
    );
}

export default InputForm;