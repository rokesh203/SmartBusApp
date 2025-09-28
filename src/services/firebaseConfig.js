import { initializeApp } from 'firebase/app';
const firebaseConfig = {
  apiKey: 'YOUR_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'SENDER_ID',
  appId: 'APP_ID'
};
const app = initializeApp(firebaseConfig);
export default app;
