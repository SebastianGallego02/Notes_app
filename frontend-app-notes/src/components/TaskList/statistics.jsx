

// components/Statistics.jsx
import React from 'react';

export function Statistics({ counts }) {
  return (
    <div className="mt-8 text-center">
      <div className="inline-flex items-center gap-6 bg-white rounded-full px-6 py-3 shadow-lg border border-amber-200">
        <StatItem color="bg-blue-500" label="Total" count={counts.todas} />
        <StatItem color="bg-yellow-500" label="Pendientes" count={counts.pendientes} />
        <StatItem color="bg-green-500" label="Completadas" count={counts.completadas} />
      </div>
    </div>
  );
}

function StatItem({ color, label, count }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-3 h-3 ${color} rounded-full`}></span>
      <span className="text-sm text-gray-600">{label}: {count}</span>
    </div>
  );
}