import React, { useState, useEffect } from "react";
import Task from './Task';
import '../stylesheets/TaskList.css';
import TaskForm from "./TaskForm";
import { CategorySelector } from "./utils/CategorySelector";
import { Pagination } from "./utils/Pagination";
import { TaskService } from '../services/TaskService';
import Modal from './Modal.jsx';

function TaskList() {

  const [selectedValue, setSelectedValue] = useState('');
  const [tasksPerPage, settasksPerPage] = useState(3)
  const [currentPage, setCurrentPage] = useState(1)
  const [showArchived, setShowArchived] = useState(false)
  const [visible, setVisible] = useState(false);
 
  const {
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
  } = TaskService();

  const totalTasks = tasks.length;
  const totalArchivedTasks =  tasks.filter(task => task.archived === true);

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };
  const handleCloseModal = () => setVisible(false);

  const handleHideArchived = () => {
    setShowArchived(false);
  }
  const handleShowArchived = () => {
    setShowArchived(true);
  }

  const lastIndex = currentPage * tasksPerPage;
  const firstIndex = lastIndex - tasksPerPage;

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <>
      {
        loading ? <div>Loading</div>
          :
          <>
            {
              showArchived ? <h1>My Archived Notes</h1> : <h1>My Notes</h1>
            }
            <div className="container-btns">
              <button className="btn-notes-archived" onClick={handleHideArchived}>My notes</button>
              <button className="btn-notes-archived" onClick={handleShowArchived}>My archived notes</button>
            </div>
            <TaskForm onSubmit={addTask} selectedValue={selectedValue} />
            <div className="category-selector"><CategorySelector selectedValue={selectedValue} onChangeSelect={handleChange} /></div>
            <div className="task-list-container">
              {
                showArchived ? tasks.filter(task => task.archived === true).map((task) =>
                  <Task
                    key={task.id}
                    id={task.id}
                    description={task.description}
                    archiveTask={archiveTask}
                    completed={task.completed}
                    completeTask={completeTask}
                    deleteTask={deleteTask}
                  />
                ).slice(firstIndex, lastIndex) :
                  tasks.filter(tarea => tarea.archived === false).map((task) =>
                    <Task
                      key={task.id}
                      id={task.id}
                      description={task.description}
                      archiveTask={archiveTask}
                      completed={task.completed}
                      completeTask={completeTask}
                      deleteTask={deleteTask}
                      setVisible={setVisible}
                    />
                  ).slice(firstIndex, lastIndex)
              }
            </div>
            <Modal visible={visible} onClose={handleCloseModal} />
            <Pagination tasksPerPage={tasksPerPage} currentPage={currentPage} setCurrentPage={setCurrentPage} totalTasks={totalTasks} totalArchivedTasks={totalArchivedTasks}/>
          </>
      }
    </>
  );
}

export default TaskList;