// src/pages/LoginPage.js
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import { loginStart, loginSuccess, loginFailure } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.auth);

  const handleGoogleLogin = async () => {
    try {
      dispatch(loginStart());

      const result = await signInWithPopup(auth, googleProvider);
      const u = result.user;

      dispatch(
        loginSuccess({
          uid: u.uid,
          email: u.email,
          name: u.displayName,
          photoURL: u.photoURL,
        })
      );
    } catch (err) {
      console.error('Error al iniciar sesión con Google:', err.code, err.message);
      dispatch(loginFailure(err.message));
    }
  };

  useEffect(() => {
    if (user) {
      navigate('/private');
    }
  }, [user, navigate]);

  return (
    <div>
      <h1>Login con Google</h1>

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <button onClick={handleGoogleLogin}>
        Iniciar sesión con Google
      </button>
    </div>
  );
};

export default LoginPage;
