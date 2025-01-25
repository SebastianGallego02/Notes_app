import './App.css';

import { BrowserRouter, Route, Switch } from 'react-router-dom';
import Home from './pages/Home.jsx';
import { Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Categories from './pages/Categories.jsx';
import ProtectedRoute from './components/utils/ProtectedRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          <Route path='login' element={<Login />}></Route>
          <Route path='register' element={<Register />}></Route>
          <Route element={<ProtectedRoute />}>
            
            <Route path='/home' element={<Home />}></Route>
              <Route path='categories' element={<Categories />}></Route>
            </Route>

            <Route path='*' element={<Home />}></Route>
         
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
