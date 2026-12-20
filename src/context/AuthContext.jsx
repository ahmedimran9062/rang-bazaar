import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updatePassword,
} from "firebase/auth";
import { auth } from "../firebase";
import PageLoader from "../components/PageLoader/PageLoader";

const AuthContext = createContext(null);
const ROLES_KEY = "rang_bazaar_roles";

const ADMIN_EMAIL = "admin@rangbazaar.com"; // pick any email

function resolveRole(firebaseUser) {
  if (firebaseUser.email === ADMIN_EMAIL) return "admin";
  const roles = JSON.parse(localStorage.getItem(ROLES_KEY) || "{}");
  return roles[firebaseUser.uid] || "user";
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  function getStoredRoles() {
    const raw = localStorage.getItem(ROLES_KEY);
    return raw ? JSON.parse(raw) : {};
  }

  function saveRole(uid, userRole) {
    const roles = getStoredRoles();
    roles[uid] = userRole;
    localStorage.setItem(ROLES_KEY, JSON.stringify(roles));
    setRole(userRole);
  }

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setRole(resolveRole(firebaseUser));
      } else {
        setRole(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  async function signup(email, password, selectedRole = "user") {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    saveRole(cred.user.uid, selectedRole);
    return cred.user;
  }

  async function login(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const userRole = resolveRole(cred.user);
    setRole(userRole);
    return userRole;
  }

  async function logout() {
    await signOut(auth);
    setRole(null);
  }
  async function changePassword(newPassword) {
    await updatePassword(auth.currentUser, newPassword);
  }

  return (
    <AuthContext.Provider
      value={{ user, role, loading, signup, login, logout, changePassword }}
    >
      {loading ? <PageLoader fullScreen /> : children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
