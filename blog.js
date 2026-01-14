import { db } from "./firebase.js";
import {
collection, getDocs, query, orderBy
} from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
const snapshot = await getDocs(q);

snapshot.forEach(doc => {
  console.log(doc.data());
});


import { db, storage } from "./firebase.js";
import {
collection, addDoc, serverTimestamp
} from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import {
ref, uploadBytes, getDownloadURL
} from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

export async function createBlog(title, content, file, userId) {
  let imageUrl = "";
  
  if (file) {
    const imgRef = ref(storage, `blogs/${Date.now()}_${file.name}`);
    await uploadBytes(imgRef, file);
    imageUrl = await getDownloadURL(imgRef);
  }

  await addDoc(collection(db, "blogs"), {
    title,
    content,
    imageUrl,
    userId,
    createdAt: serverTimestamp()
  });
}