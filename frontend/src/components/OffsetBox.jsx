import React from 'react';

function OffsetBox({ yearly_co2 }) {
    const trees = Math.ceil(yearly_co2 / 21.7);

    return (
        <div className="bg-green-800 text-white rounded-2xl p-6 text-center">
            <div className="text-4xl mb-3">🌳</div>
            <h3 className="text-lg font-bold mb-2">Carbon Offset</h3>
            <p className="text-green-200 text-sm">
                To offset your yearly footprint of{' '}
                <span className="text-white font-bold">{(yearly_co2 / 1000).toFixed(1)} tonnes CO₂</span>,
                you would need to plant
            </p>
            <div className="text-5xl font-bold my-3">{trees}</div>
            <p className="text-green-200 text-sm">trees and let them grow for 10 years</p>
        </div>
    );
}

export default OffsetBox;