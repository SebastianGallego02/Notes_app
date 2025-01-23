import './App.css';

import { BrowserRouter, Route, Switch } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Archived from './pages/Archived.jsx';
import { Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Categories from './pages/Categories.jsx';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='archived' element={<Archived/>}></Route>
          <Route path='categories' element={<Categories/>}></Route>
          <Route path='login' element={<Login/>}></Route>
          <Route path='register' element={<Register/>}></Route>
          <Route path='/' element={<Home/>}></Route>
          <Route path='*' element={<Home/>}></Route>
        </Route>
      </Routes>
  </BrowserRouter>
  );
}

export default App;
