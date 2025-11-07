
// components/Header.jsx
import React from 'react';

export function Header({ title = "Task Manager Pro", subtitle = "Gestiona tus tareas con estados avanzados y seguimiento completo" }) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-5xl font-bold text-amber-800 mb-2">
        {title}
      </h1>
      <p className="text-amber-600 text-lg">
        {subtitle}
      </p>
    </div>
  );
}