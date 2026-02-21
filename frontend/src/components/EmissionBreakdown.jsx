import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function EmissionBreakdown({ breakdown }) {
    const data = {
        labels: ['Electricity', 'Car Travel', 'Flights', 'Diet', 'Cooking'],
        datasets: [{
            data: [
                breakdown.electricity,
                breakdown.car,
                breakdown.flights,
                breakdown.diet,
                breakdown.lpg,
            ],
            backgroundColor: ['#3B82F6', '#EF4444', '#F59E0B', '#10B981', '#8B5CF6'],
            borderWidth: 0,
        }],
    };

    const options = {
        plugins: {
            legend: { position: 'bottom', labels: { padding: 20, font: { size: 13 } } },
            tooltip: {
                callbacks: {
                    label: (ctx) => ` ${ctx.label}: ${ctx.raw} kg CO₂`
                }
            }
        },
        cutout: '65%',
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🍩 Emission Breakdown</h3>
            <Doughnut data={data} options={options} />
        </div>
    );
}

export default EmissionBreakdown;