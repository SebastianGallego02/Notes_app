// components/EmptyState.jsx
import React from 'react';
import { Icon } from '@iconify/react';

export function EmptyState({ totalTasks, activeFilter }) {
  const getMessage = () => {
    if (totalTasks === 0) {
      return {
        title: 'No hay tareas aún',
        subtitle: 'Crea tu primera tarea para comenzar a organizar tu trabajo',
        icon: 'mdi:clipboard-text-outline'
      };
    }
    return {
      title: `No hay tareas en ${activeFilter.toLowerCase()}`,
      subtitle: 'Prueba con otro filtro o crea una nueva tarea',
      icon: 'mdi:filter-off'
    };
  };

  const { title, subtitle, icon } = getMessage();

  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
      <Icon icon={icon} className="w-16 h-16 mb-4 text-gray-300" />
      <p className="text-xl font-medium mb-2">{title}</p>
      <p className="text-gray-500">{subtitle}</p>
    </div>
  );
}