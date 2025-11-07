

// components/ErrorMessage.jsx
import React from 'react';

export function ErrorMessage({ error }) {
  if (!error) return null;
  
  return (
    <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4 text-center">
      <p className="text-red-700">Error: {error}</p>
    </div>
  );
}