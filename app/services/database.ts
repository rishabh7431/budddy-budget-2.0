import { db } from "../../firebaseConfig";
import {
  collection,
  addDoc,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  onSnapshot,
  updateDoc,
  deleteDoc,
  Timestamp,
} from "firebase/firestore";

// ----- Users -------------------------------------------------
export const createUserProfile = async (uid: string, email: string, username: string) => {
  const userRef = doc(db, "users", uid);
  await setDoc(userRef, { 
    email, 
    username, 
    createdAt: Timestamp.now(), 
    personalBudget: 2500 // Default Personal Budget
  });
};

export const getUserProfile = async (uid: string) => {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
};

export const updateUserBudgets = async (uid: string, personalBudget: number) => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    personalBudget
  });
};

// ----- Transactions -------------------------------------------
export const addTransaction = async (data: {
  amount: number;
  description: string;
  date: Date;
  categoryId: string;
  userId: string;
}) => {
  const coll = collection(db, "transactions");
  await addDoc(coll, {
    ...data,
    type: 'Personal', // Force all transactions to be Personal
    timestamp: Timestamp.fromDate(data.date),
  });
};

export const subscribeTransactions = (
  userId: string,
  callback: (transactions: any[]) => void
) => {
  const baseQuery = query(
    collection(db, "transactions"),
    where("userId", "==", userId)
  );

  const unsubUser = onSnapshot(baseQuery, (snap) => {
    const arr = snap.docs.map((d) => {
      const data = d.data();
      return { 
        id: d.id, 
        ...data, 
        date: data.timestamp ? data.timestamp.toDate().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Unknown' 
      };
    });
    callback(arr);
  });

  return () => {
    unsubUser();
  };
};


