// src/pages/PrivatePage.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { logout } from '../features/authSlice';

const PrivatePage = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  };

  // 👇 AQUÍ: si no hay usuario, mostramos el mensaje de acceso restringido
  if (!user) {
    return (
      <div style={{ padding: '1rem' }}>
        <h2>Acceso restringido</h2>
        <p>Debes iniciar sesión con tu cuenta de Google para acceder a esta página.</p>
      </div>
    );
  }

  // Si sí hay usuario, mostramos la zona privada normal
  return (
    <div style={{ padding: '1rem' }}>
      <h1>Zona privada</h1>
      <p>Hola, {user.name}</p>
      {user.photoURL && (
        <img
          src={user.photoURL}
          alt="Avatar"
          width={80}
          style={{ borderRadius: '50%', marginTop: '0.5rem' }}
        />
      )}
      <br />
      <button onClick={handleLogout} style={{ marginTop: '1rem' }}>
        Cerrar sesión
      </button>
    </div>
  );
};

export default PrivatePage;
