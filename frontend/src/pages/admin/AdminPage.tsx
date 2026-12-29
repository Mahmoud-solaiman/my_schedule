import { Route, Routes } from "react-router-dom";
import { Header } from "../../components/Header";
import { SidePanel } from "../../components/SidePanel";
import './AdminPage.scss';
import { Dashboard } from "./dashboard/Dashboard";
import { Employees } from "./employees/Employees";
import { ModalProvider } from "../../context/ModalContext";

export function AdminPage() {
  return (
    <div className="admin-page-container">
      <SidePanel />
      <section className="routes-container">
        <Header />
        <ModalProvider>
          <Routes>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="employees" element={<Employees />} />
          </Routes>
        </ModalProvider>
      </section>
    </div>
  );
}