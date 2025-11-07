

// components/CategorySelector.jsx
import React from 'react';
import { TASK_CATEGORIES } from './taskCategories';

export function CategorySelector({ selectedCategory, onCategoryChange }) {
  const getCurrentCategoryData = () => {
    return TASK_CATEGORIES.find(cat => cat.label === selectedCategory) || TASK_CATEGORIES[1];
  };

  return (
    <div className="flex-1">
      <div className="relative">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full px-4 py-3 pl-10 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none text-gray-700 appearance-none bg-white"
        >
          {TASK_CATEGORIES.map((category) => (
            <option key={category.label} value={category.label}>
              {category.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <div className={`w-3 h-3 rounded-full ${getCurrentCategoryData().color}`}></div>
        </div>
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}