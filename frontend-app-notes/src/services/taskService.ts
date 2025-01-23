import { useEffect, useState } from 'react';

interface Task {
  id: number;
  description: string;
  completed: boolean;
  active: boolean;
  archived: boolean;
}

const UserService = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/users');
      if (!response.ok) throw new Error('Error loading tasks');
      const data = await response.json();
      setTasks(data);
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
          completed = task.completed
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

      const jsonData = await response.json();
      console.log(jsonData)
      //setTasks(jsonData);
      setTasks(updatedTasks);
    } catch (error) {
      console.error('Error al llamar al backend:', error);
    }
  };

  const addTask = async (task) => {
    if (task.description.trim()) {
      task.description = task.description.trim();

      try {
        console.log("valor seleccionado : " + selectedValue)
        const postData = {
          description: task.description,
          completed: false,
          active: true,
          archived: false,
          category: selectedValue
        };

        const response = await fetch('http://localhost:3000/api/v1/tasks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(postData),
        });

        const jsonData = await response.json();
        //console.log(jsonData)
        setTasks([jsonData, ...tasks]);
        //setTasks(jsonData);
      } catch (e) {
        console.log(e)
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

      const jsonData = await response.json();
      console.log(jsonData)

      const updatedTasks = tasks.filter(task => task.id !== id);
      setTasks(updatedTasks);
    } catch (error) {
      console.error('Couldnt delete the task:', error);
    }
  };

   const fetchData = async ()=>{
      try{
          const response = await fetch('http://localhost:3000/api/v1/tasks');
          const jsonData = await response.json();
          console.log(jsonData)
          setTasks(jsonData)
      }
      catch(e){
          console.log(e)
      }
  }
  
  useEffect(()=>{
      fetchData()
  }, [])



  return {
    tasks,
    loading,
    error,
    fetchTasks,
    archiveTask,
  };
};

export default UserService;