import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { subscribeTransactions, getUserProfile } from "../services/database";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebaseConfig";

export const useBudgetData = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (!user) return;

    let unsubTx: () => void;

    
    // Subscribe to profile updates in real-time
    const unsubProfile = onSnapshot(doc(db, "users", user.uid), (snap) => {
      if (snap.exists()) {
        const p = snap.data();
        setProfile(p);

        // Ensure we only subscribe once 
        if (unsubTx) unsubTx();

        unsubTx = subscribeTransactions(
          user.uid,
          (newTx) => {
            setTransactions((prev) => {
              const map = new Map(prev.map((t) => [t.id, t]));
              newTx.forEach((t) => map.set(t.id, t));
              return Array.from(map.values()).sort((a: any, b: any) => b.timestamp - a.timestamp);
            });
            setLoading(false);
          }
        );


      }
    });

    return () => {
      unsubProfile();
      if (unsubTx) unsubTx();
    };
  }, [user]);

  const personalSpent = transactions.reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  return {
    transactions,
    personalSpent,
    loading,
    profile,
  };
};
