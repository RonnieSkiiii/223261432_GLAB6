import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

const tasksCol = collection(db, 'tasks');

export async function addTask(text) {
  const payload = { text: String(text).trim(), createdAt: serverTimestamp() };
  const ref = await addDoc(tasksCol, payload);
  return { id: ref.id, ...payload };
}

export async function getTasks() {
  const snapshot = await getDocs(query(tasksCol, orderBy('createdAt', 'desc')));
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

export function deleteTask(id) {
  return deleteDoc(doc(tasksCol, id));
}


