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
  const [taskStatus, setStatus] = useState("pendiente")
  const [visible, setVisible] = useState(false);
  const [editingElement, setEditingElement] = useState();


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
    console.log(event.target.value);
    
    setSelectedValue(event.target.value);
  };
  const handleCloseModal = () => setVisible(false);

  const handleHideArchived = () => {
    setStatus("pendiente");
    setCurrentPage(1);
  }
  const handleShowArchived = () => {
    setStatus("pendiente");
    setCurrentPage(1);
  }
  const handleSetVisibleEdit = (id) => {
    console.log(id);
    
    setEditingElement(id);
    setVisible(true);
  }

  const handleAddNote = (e)=>{
    addTask(e, selectedValue)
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
              taskStatus ? <h1>My Archived Notes</h1> : <h1>My Notes</h1>
            }
            <div className="container-btns">
              <button className="btn-notes-archived" onClick={handleHideArchived}>My notes</button>
              <button className="btn-notes-archived" onClick={handleShowArchived}>My archived notes</button>
            <div className="category-selector"><CategorySelector selectedValue={selectedValue} onChangeSelect={handleChange} /></div>
            </div>
            <TaskForm onSubmit={handleAddNote} selectedValue={selectedValue} />
            <div className="task-list-container">
              {
                taskStatus === "pendiente" ? tasks.filter(task => task.status === "pendiente").map((task) =>
                  <Task
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    archiveTask={archiveTask}
                    completed={task.completed}
                    completeTask={completeTask}
                    deleteTask={deleteTask}
                  />
                ).slice(firstIndex, lastIndex) :
                  tasks.filter(tarea => tarea.status === "en_progreso").map((task) =>
                    <Task
                      key={task.id}
                      id={task.id}
                      description={task.description}
                      archiveTask={archiveTask}
                      completed={task.completed}
                      completeTask={completeTask}
                      deleteTask={deleteTask}
                      handleSetVisibleEdit={handleSetVisibleEdit}
                    />
                  ).slice(firstIndex, lastIndex)
              }
            </div>
            <Modal visible={visible} onClose={handleCloseModal} editingElement={editingElement}/>
            <Pagination 
            tasksPerPage={tasksPerPage} currentPage={currentPage} 
            setCurrentPage={setCurrentPage} totalTasks={totalTasks} 
            totalArchivedTasks={totalArchivedTasks} 
            />
          </>
      }
    </>
  );
}

export default TaskList;