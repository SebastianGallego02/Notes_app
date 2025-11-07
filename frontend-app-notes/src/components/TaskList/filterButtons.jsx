// components/FilterButtons.jsx
import React from 'react';
import { Icon } from '@iconify/react';

export function FilterButtons({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-3 mb-8 justify-center">
      {filters.map((filter) => (
        <button
          key={filter.label}
          onClick={() => onFilterChange(filter.label)}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center gap-2 ${
            activeFilter === filter.label
              ? 'bg-gradient-to-r from-orange-400 to-amber-500 text-white shadow-lg'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-600'
          }`}
        >
          <Icon icon={filter.icon} className="w-5 h-5" />
          <span>{filter.label} ({filter.count})</span>
        </button>
      ))}
    </div>
  );
}
