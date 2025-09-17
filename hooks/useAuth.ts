import { onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { FIREBASE_AUTH } from '../firebase/firebaseConfig';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(FIREBASE_AUTH, (user) => {
      console.log("Auth state changed:", user);
      setUser(user);
      setLoading(false);
    });

    return unsubscribe; // 🔁 se desuscribe cuando el componente se desmonta
  }, []);

  return { user, loading };
}
