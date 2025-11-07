import { useEffect, useState } from 'react';


export const TaskService = () => {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/users');
      if (!response.ok) throw new Error('Error loading tasks');
      const data = await response.json();
      //setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };


  const archiveTask = async (id) => {
    try {
      let archived = true;
      const updatedTasks = tasks.map(task => {
        if (task.id == id) {
          task.archived = !task.archived;
          archived = task.archived
        }
        return task;
      });
      const patchData = {
        archived: archived,
      };
      const response = await fetch(`http://localhost:3000/api/v1/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patchData),
      });

      if (!response.ok) throw new Error('Error updating task');
      const jsonData = await response.json();
      console.log(jsonData)
      //setTasks(jsonData);
      setTasks(updatedTasks);
    } catch (error) {
      console.error('Error al llamar al backend:', error);
    }
  };

  const completeTask = async (id) => {
    try {
      let completed = false;
      const updatedTasks = tasks.map(task => {
        if (task.id == id) {
          task.completed = !task.completed;
          completed = task.completed;
        }
        return task;
      });
      const patchData = {
        completed: completed,
      };
      const response = await fetch(`http://localhost:3000/api/v1/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patchData),
      });

      if (!response.ok) throw new Error('Error updating task');
      const jsonData = await response.json();
      console.log(jsonData)
      //setTasks(jsonData);
      setTasks(updatedTasks);
    } catch (error) {
      console.error('Error al llamar al backend:', error);
    }
  };

  const addTask = async (task) => {
    const description = task.title || task.description;
    if (description && description.trim()) {
      try {
        const postData = {
          description: description,
          active: true,
          completed: false,
          archived: false,
        };

        const response = await fetch('http://localhost:3000/api/v1/tasks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(postData),
        });

        if (!response.ok) throw new Error('Error creating task');
        const jsonData = await response.json();
        setTasks([jsonData, ...tasks]);
      } catch (e) {
        console.error('Error creating task:', e);
      }
    }
  };

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/v1/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Error deleting task');
      const jsonData = await response.json();
      console.log(jsonData)

      const updatedTasks = tasks.filter(task => task.id !== id);
      setTasks(updatedTasks);
    } catch (error) {
      console.error('Couldnt delete the task:', error);
    }
  };

 
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:3000/api/v1/tasks');
      if (!response.ok) throw new Error('Error loading tasks');
      const jsonData = await response.json();
      console.log('Tasks loaded:', jsonData);
      // El backend devuelve un array directamente o en jsonData.data
      const tasksData = Array.isArray(jsonData) ? jsonData : (jsonData.data || jsonData);
      setTasks(tasksData || []);
    } catch (e) {
      console.error('Error fetching tasks:', e);
      setError(e instanceof Error ? e.message : 'Unknown error');
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }



  return {
    tasks,
    setTasks,
    loading,
    error,
    fetchTasks,
    archiveTask,
    fetchData,
    completeTask,
    deleteTask,
    addTask,
  };
};