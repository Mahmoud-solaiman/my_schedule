import { Route, Routes, Navigate } from "react-router-dom";
import { AuthPage } from "./pages/auth/AuthPage";
import { useEffect } from "react";
import MessagePopUp from "./components/MessagePopUp";
import { AdminPage } from "./pages/admin/AdminPage";
import { useMessage } from "./hooks/MessageHook";


export default function App() {
  const { messageData } = useMessage();
  const modeStorage = localStorage.getItem('mode');

  useEffect(() => {
    if (modeStorage === 'light') {
      document.body.classList.add('light');
    }
  }, [modeStorage]);
  
  return (
    <>
      {
        messageData.isMessage && 
          <MessagePopUp />
      }
      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" />} />
        <Route path="/auth/register" element={
          <AuthPage type="register" />
        } />
        <Route path="/auth/login" element={
          <AuthPage type="login" />
        } />
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
    </>
  );
}