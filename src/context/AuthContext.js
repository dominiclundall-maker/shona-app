import React, { createContext, useContext, useReducer, useEffect } from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '../config/firebase';

const AuthContext = createContext();

const initialState = {
  user: null,
  loading: true,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, loading: false, error: null };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch({ type: 'SET_USER', payload: user });
    });
    return unsubscribe;
  }, []);

  async function signUp(email, password) {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }

  async function signIn(email, password) {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }

  async function signOut() {
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }

  async function resetPassword(email) {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }

  function clearError() {
    dispatch({ type: 'CLEAR_ERROR' });
  }

  return (
    <AuthContext.Provider value={{ state, signUp, signIn, signOut, resetPassword, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
