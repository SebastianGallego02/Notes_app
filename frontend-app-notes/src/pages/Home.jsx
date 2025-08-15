import React, { useState, useEffect } from 'react';
import TaskList from '../components/TaskList.jsx';
import HomePage from '../stylesheets/HomePage.css'

const Home = () => {

  const [archived, setarchived] = useState(true)

  const handleArchived = () => {
    setarchived(!archived)
  }
  return ( 
  <div className="aplication bg-black">
    <div className=''>
      <h1 className="title">My Tasks</h1>
    </div>
    <div className='tareas-lista-principal'>
      <TaskList/>
    </div>
  </div>
  );
};
export default Home;
