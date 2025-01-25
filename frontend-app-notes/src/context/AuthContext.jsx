import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  //const [token, setToken] = useState('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInVzZXJuYW1lIjoiam9obiIsImlhdCI6MTczNzY5MjUyOSwiZXhwIjoxNzM3NjkyNjg5fQ._vr2KJW17YkTDfoZ0g-0__u_eczLd12fnhHYF7GPqU4');
  const [logoutTimer, setLogoutTimer] = useState(null);

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);

    // Iniciar el temporizador de logout de 4 horas
    const timer = setTimeout(() => {
      logout();
    }, 4 * 60 * 60 * 1000); // 4 horas en milisegundos

    setLogoutTimer(timer);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');

    // Limpiar el temporizador de logout
    if (logoutTimer) {
      clearTimeout(logoutTimer);
      setLogoutTimer(null);
    }
  };

  useEffect(() => {
    // Limpiar el temporizador de logout si el componente se desmonta
    return () => {
      if (logoutTimer) {
        clearTimeout(logoutTimer);
      }
    };
  }, [logoutTimer]);

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
