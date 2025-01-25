import React, { useState, useEffect } from 'react';
import TaskList from '../components/TaskList.jsx';
import HomePage from '../stylesheets/HomePage.css'

const Home = () => {

  const [archived, setarchived] = useState(true)

  const handleArchived = () => {
    setarchived(!archived)
  }
  return ( 
  <div className="aplicacion">
    <div className='tareas-lista-principal'>
      <TaskList/>
    </div>
  </div>
  );
};
export default Home;
