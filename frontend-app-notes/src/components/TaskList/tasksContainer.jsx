

// components/TasksContainer.jsx
import React from 'react';
import { TaskItem } from './taskItem';
import { EmptyState } from './emptyState';

export function TasksContainer({ 
  filteredTasks, 
  totalTasks, 
  activeFilter, 
  onArchive, 
  onComplete, 
  onDelete 
}) {
  if (filteredTasks.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 min-h-96 border border-amber-200">
        <EmptyState totalTasks={totalTasks} activeFilter={activeFilter} />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 min-h-96 border border-amber-200">
      <div className="grid gap-4">
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onArchive={onArchive}
            onComplete={onComplete}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
