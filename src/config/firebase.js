import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAbgdu7CBZepS4Q86X5aM3u3hPeqhgPZ4s',
  authDomain: 'shona-app-522df.firebaseapp.com',
  projectId: 'shona-app-522df',
  storageBucket: 'shona-app-522df.firebasestorage.app',
  messagingSenderId: '436424259732',
  appId: '1:436424259732:web:beea8720c52c611b625c81',
  measurementId: 'G-RJCEX74BTN',
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export default app;
