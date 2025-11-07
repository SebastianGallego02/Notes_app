
// components/TaskItem.jsx
import React from 'react';
import { TASK_CATEGORIES } from './taskCategories';
import { TaskActions } from './taskActions';

export function TaskItem({ task, onArchive, onComplete, onDelete }) {
  const categoryData = TASK_CATEGORIES.find(cat => cat.label === task.category) || TASK_CATEGORIES[1];
  
  const getStatusLabel = (status, completed) => {
    if (completed) return 'Completada';
    switch(status) {
      case 'pendiente': return 'Pendiente';
      case 'en_progreso': return 'En Progreso';
      default: return 'Pendiente';
    }
  };

  return (
    <div className={`${task.status === "Completada" ? "bg-orange-300": "bg-gray-100"} rounded-xl p-6 border border-gray-100 hover:border-orange-200 transition-all duration-200 hover:shadow-md`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-3 h-3 rounded-full ${categoryData.color}`}></div>
            <h3 className={`font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {task.title}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryData.textColor} bg-gray-100`}>
              {task.category || 'Media Prioridad'}
            </span>
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
              {getStatusLabel(task.status, task.completed)}
            </span>
          </div>
          {task.description && (
            <p className={`ml-6 ${task.completed ? 'line-through text-gray-400' : 'text-gray-600'}`}>
              {task.description}
            </p>
          )}
        </div>
        <TaskActions
          onArchive={() => onArchive(task.id)}
          onComplete={() => onComplete(task.id)}
          onDelete={() => onDelete(task.id)}
        />
      </div>
    </div>
  );
}