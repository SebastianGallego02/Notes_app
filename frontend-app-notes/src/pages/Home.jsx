import React, { useState, useEffect } from 'react';
import TaskList from '../components/TaskList/TaskList.jsx';

const Home = () => {

  const [archived, setarchived] = useState(true)

  const handleArchived = () => {
    setarchived(!archived)
  }
  return ( 
  <div className="aplication w-full bg-white p-5">
      <TaskList/>
  </div>
  );
};
export default Home;