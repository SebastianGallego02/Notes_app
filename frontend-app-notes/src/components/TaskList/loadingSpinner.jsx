
// components/LoadingSpinner.jsx
import React from 'react';

export function LoadingSpinner({ message = "Cargando tareas..." }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
        <p className="text-amber-800 text-lg">{message}</p>
      </div>
    </div>
  );
}