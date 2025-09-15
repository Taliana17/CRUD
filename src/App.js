// src/App.js
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState, useEffect } from 'react';
import Show from './components/Show';
import Login from './components/Login';
import { auth } from './firebaseConfig/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Edit from './components/Edit';
import Create from './components/Create';

//importamos el router
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';


function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Escuchar cambios de sesión
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe(); // limpiar listener
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="App container">
      <Router>
        <h1 className="text-center mt-4">Bienvenido a Lookation</h1>
        <div className="text-end">
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>Cerrar sesión</button>
        </div>
        <Routes>
          <Route path="/" element={<Show />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/create" element={<Create />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App
