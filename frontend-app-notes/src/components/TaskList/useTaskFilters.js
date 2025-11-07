import { useMemo } from 'react';

export function useTaskFilters(tasks) {
  const getFilterCounts = useMemo(() => ({
    todas: tasks.length,
    pendientes: tasks.filter(t => t.status === 'pendiente').length,
    progreso: tasks.filter(t => t.status === 'en_progreso').length,
    completadas: tasks.filter(t => t.completed === true).length,
  }), [tasks]);

  const filters = useMemo(() => [
    { label: 'Todas', count: getFilterCounts.todas, key: 'todas', icon: 'mdi:format-list-bulleted' },
    { label: 'Pendientes', count: getFilterCounts.pendientes, key: 'pendientes', icon: 'mdi:clock-outline' },
    { label: 'En Progreso', count: getFilterCounts.progreso, key: 'progreso', icon: 'mdi:play-circle' },
    { label: 'Completadas', count: getFilterCounts.completadas, key: 'completadas', icon: 'mdi:check-circle' },
  ], [getFilterCounts]);

  const getFilteredTasks = (tasks, activeFilter) => {
    switch(activeFilter) {
      case 'Pendientes':
        return tasks.filter(task => task.status === 'pendiente');
      case 'En Progreso':
        return tasks.filter(task => task.status === 'en_progreso');
      case 'Completadas':
        return tasks.filter(task => task.completed === true);
      default:
        return tasks;
    }
  };

  return { filters, getFilteredTasks, counts: getFilterCounts };
}