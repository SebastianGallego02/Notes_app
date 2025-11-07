import React, { useState, useEffect } from "react";
import { TaskService } from '../../services/TaskService';
import { useTaskFilters } from './useTaskFilters';
import { LoadingSpinner } from './LoadingSpinner';
import { Header } from './Header';
import { CreateTaskForm } from './CreateTaskForm';
import { FilterButtons } from './FilterButtons';
import { TasksContainer } from './TasksContainer';
import { Statistics } from './Statistics';
import { ErrorMessage } from './ErrorMessage';

function TaskList() {
  const [activeFilter, setActiveFilter] = useState('Todas');
  
  // Usar el TaskService existente
  const {
    tasks,
    loading,
    error,
    fetchData,
    archiveTask,
    completeTask,
    deleteTask,
    addTask,
  } = TaskService();

  // Usar el hook personalizado para filtros
  const { filters, getFilteredTasks, counts } = useTaskFilters(tasks);
  
  // Obtener tareas filtradas
  const filteredTasks = getFilteredTasks(tasks, activeFilter);

  // Handlers
  const handleCreateTask = (taskData) => {
    console.log("Creando tarea:", taskData);
    addTask(taskData);
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Header />
        
        <CreateTaskForm onCreateTask={handleCreateTask} />
        
        <TasksContainer
          filteredTasks={filteredTasks}
          totalTasks={tasks.length}
          activeFilter={activeFilter}
          onArchive={archiveTask}
          onComplete={completeTask}
          onDelete={deleteTask}
        />
        
        <FilterButtons 
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <ErrorMessage error={error} />
        <Statistics counts={counts} />
      </div>
    </div>
  );
}

export default TaskList;