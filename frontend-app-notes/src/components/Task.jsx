import React from 'react';
import '../stylesheets/Task.css';
import { AiOutlineDelete } from 'react-icons/ai';
import { FaEdit } from "react-icons/fa";
import { FaArchive } from "react-icons/fa";

function Task({ id, title, completed, completeTask, archived, archiveTask, active, activeTask, deleteTask, editTask, handleSetVisibleEdit }){
  return (
    <div className={completed ? 'task-container bg-orange-400' : 'task-container bg-blue-500'}>
      <div 
      className=' text-white'
      onClick={()=> completeTask(id)}>
        {title}
      </div>
      <div className='icons-container'>
      <div 
        className='task-container-icons'
        onClick={() => archiveTask(id)}>
          <FaArchive className='task-icon archive'/>
        </div>
     
        <div 
        className='task-container-icons'
        onClick={() => handleSetVisibleEdit(id)}>
          <FaEdit className='task-icon '/>
        </div>
        <div 
        className='task-container-icons'
        onClick={() => deleteTask(id)}>
          <AiOutlineDelete className='task-icon'/>
        </div>
      </div>
    </div>
  )
}

export default Task;