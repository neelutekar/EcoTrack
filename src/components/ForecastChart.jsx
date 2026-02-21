import React from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS, LineElement, PointElement,
    LinearScale, CategoryScale, Tooltip, Legend, Filler
} from 'chart.js';

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler);

function ForecastChart({ forecast }) {
    const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];

    const data = {
        labels: months,
        datasets: [
            {
                label: 'Your CO₂ (kg)',
                data: forecast,
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239,68,68,0.08)',
                fill: true,
                tension: 0.4,
                pointRadius: 4,
            },
            {
                label: 'India Average',
                data: Array(12).fill(158), // 1900kg / 12 months
                borderColor: '#16a34a',
                borderDash: [6, 4],
                pointRadius: 0,
                tension: 0,
            }
        ],
    };

    const options = {
        plugins: { legend: { position: 'bottom' } },
        scales: {
            y: { beginAtZero: false, title: { display: true, text: 'kg CO₂' } }
        },
        responsive: true,
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">📈 12-Month Forecast</h3>
            <Line data={data} options={options} />
        </div>
    );
}

export default ForecastChart;