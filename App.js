import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from './firebaseConfig';

import LoginScreen from './screens/loginScreen00';
import HomeScreen from './screens/homeScreen01';

export default function App() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) return null;

  return user
    ? <HomeScreen user={user} setUser={setUser} />
    : <LoginScreen setUser={setUser} />;
}