import React from 'react';
import { Icon } from '@iconify/react';

export function TaskActions({ onArchive, onComplete, onDelete }) {
  return (
    <div className="flex gap-2 ml-4">
      <button 
        onClick={onArchive}
        className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
        title="Archivar tarea"
      >
        <Icon icon="mdi:archive" className="w-5 h-5 text-yellow-400" />
      </button>
      <button 
        onClick={onComplete}
        className="p-2 text-yellow-500 hover:bg-green-50 rounded-lg transition-colors"
        title="Marcar como completada"
      >
        <Icon icon="mdi:check-circle" className="w-5 h-5" />
      </button>
      <button 
        onClick={onDelete}
        className="p-2 text-red-800 hover:bg-red-50 rounded-lg transition-colors"
        title="Eliminar tarea"
      >
        <Icon icon="mdi:delete" className="w-5 h-5" />
      </button>
    </div>
  );
}