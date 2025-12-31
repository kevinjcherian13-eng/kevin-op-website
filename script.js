

// Initialize Firebase
const appId = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCb0BWiXY58cH09urDWWkONLhQrT7iDdLI",
  authDomain: "kevin-portfolio-f3c38.firebaseapp.com",
  projectId: "kevin-portfolio-f3c38",
  storageBucket: "kevin-portfolio-f3c38.firebasestorage.app",
  messagingSenderId: "631620185106",
  appId: "1:631620185106:web:18faf65c9169174c44bccb",
  measurementId: "G-951QSS89XS"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// LOGIN
window.loginUser = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const phone = document.getElementById("phone").value;
  const msg = document.getElementById("loginMsg");

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "visitors", userCred.user.uid), {
      email: email,
      phone: phone,
      time: new Date()
    });

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainSite").style.display = "block";
  } catch (err) {
    msg.innerText = err.message;
  }
};

// LOGOUT
window.logout = function () {
  location.reload();
};
