// components/CreateTaskForm.jsx
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { CategorySelector } from './CategorySelector';

export function CreateTaskForm({ onCreateTask }) {
  const [isOpen, setIsOpen] = useState(true);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Media Prioridad');

  const handleSubmit = () => {
    if (taskTitle.trim()) {
      const taskData = {
        title: taskTitle,
        description: taskDescription,
        category: selectedCategory,
        status: 'pendiente',
        completed: false
      };
      
      onCreateTask(taskData);
      setTaskTitle('');
      setTaskDescription('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-amber-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gradient-to-r from-orange-400 to-amber-500 text-white font-semibold py-3 px-6 rounded-lg mb-6 flex items-center justify-center gap-2 hover:from-orange-500 hover:to-amber-600 transition-all duration-200 shadow-md"
      >
        <Icon icon="mdi:plus-circle" className="w-6 h-6" />
        Crear Nueva Tarea
      </button>

      {isOpen && (
        <div className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Título de la tarea *"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <CategorySelector 
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            
            <button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-orange-400 to-amber-500 text-white font-semibold py-3 px-8 rounded-lg hover:from-orange-500 hover:to-amber-600 transition-all duration-200 shadow-md flex items-center gap-2"
            >
              <Icon icon="mdi:plus" className="w-5 h-5" />
              Crear Tarea
            </button>
          </div>
        </div>
      )}
    </div>
  );
}