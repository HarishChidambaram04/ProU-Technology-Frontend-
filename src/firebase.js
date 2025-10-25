import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC7dJED5a5hfCqha8bU_BoeoIJSOWxMxIQ",
  authDomain: "authentication-bdaac.firebaseapp.com",
  projectId: "authentication-bdaac",
  appId: "1:455820408669:web:14c88d30984797814a9ab4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
