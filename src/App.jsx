import React from "react";
import { Routes, Route } from "react-router";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import DoctorDashboardLayout from "./pages/Dashboard/DoctorDashboardLayout";
import Hero from "./pages/Public/Hero";
import HealthLibrary from "./pages/Public/HealthLibrary";
import Blog from "./pages/Public/Blog";
import Contact from "./pages/Public/Contact";
import Login from "./pages/Auth/Login/Login";
import DashboardHome from "./pages/Dashboard/DashboardHome";
import DoctorDashboardHome from "./pages/Dashboard/DoctorDashboardHome";
import Register from "./pages/Auth/Register";
import PrivateRoute from "./pages/Auth/PrivateRoute";
import { Service } from "./pages/Public/Service";
import { DentalCareDetail } from "./pages/Public/ServiceDetails/DentalCareDetail";
import { PharmacologyDetail } from "./pages/Public/ServiceDetails/PharmacologyDetail";
import { OrthopedicDetail } from "./pages/Public/ServiceDetails/OrthopedicDetail";
import Home from "./pages/Public/Home";
import ServiceAll from "./pages/Public/ServiceAll";
import { GenealogyDetail } from "./pages/Public/ServiceDetails/GenealogyDetail";
import { RehabilitationDetail } from "./pages/Public/ServiceDetails/RehabilitationDetail";
import { HeartSurgeryDetail } from "./pages/Public/ServiceDetails/HeartSurgeryDetail";
import { GynecologicalDetail } from "./pages/Public/ServiceDetails/GynecologicalDetail";
import DoctorProfile from "./pages/Dashboard/DoctorProfile";
import StudentsDashboardHome from "./pages/Dashboard/StudentsDashboardHome";
import MedicalEventsPage from "./pages/Dashboard/medical-events";
import VaccinationsPage from "./pages/Dashboard/vaccinations";
import CheckupsPage from "./pages/Dashboard/checkups";
import MedicationsPage from "./pages/Dashboard/medications";
import ReportDashboard from "./pages/Dashboard/reports/ReportDashboard";
import SettingsDashboard from "./pages/Dashboard/settings/SettingsDashboard";
import { NotificationProvider } from "./notifications/NotificationContext";

export const App = () => {
  return (
    <NotificationProvider>
      <Routes>
        {/* Public routes with MainLayout (Header + Footer) */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="library" element={<HealthLibrary />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
          <Route path="services" element={<Service />} />
          <Route path="services/all" element={<ServiceAll />} />
          <Route path="services/dental-care" element={<DentalCareDetail />} />
          <Route path="services/pharmacology" element={<PharmacologyDetail />} />
          <Route path="services/orthopedic" element={<OrthopedicDetail />} />
          <Route path="services/genealogy" element={<GenealogyDetail />} />
          <Route path="services/rehabilitation" element={<RehabilitationDetail />} />
          <Route path="services/heart-surgery" element={<HeartSurgeryDetail />} />
          <Route path="services/gynecological" element={<GynecologicalDetail />} />
        </Route>

        {/* AuthLayout for login/register */}
        <Route path="/login" element={<AuthLayout />}>
          <Route index element={<Login />} />
        </Route>
        <Route path="/register" element={<AuthLayout />}>
          <Route index element={<Register />} />
        </Route>

        {/* Dashboard routes with DoctorDashboardLayout (Sidebar + Topbar) */}
        <Route path="/dashboard" element={<PrivateRoute><DoctorDashboardLayout /></PrivateRoute>}>
          <Route index element={<DashboardHome />} />
          <Route path="students" element={<div>Students Page (Coming Soon)</div>} />
          <Route path="health-records" element={<div>Health Records Page (Coming Soon)</div>} />
          <Route path="checkups" element={<div>Medical Checkups Page (Coming Soon)</div>} />
          <Route path="reports" element={<div>Reports Page (Coming Soon)</div>} />
          <Route path="settings" element={<div>Settings Page (Coming Soon)</div>} />
        </Route>

        {/* Temporary public dashboard route for testing */}
        <Route path="/dashboard-public" element={<DoctorDashboardLayout />}>
          <Route index element={<DoctorDashboardHome />} />
        </Route>

        {/* Doctor Dashboard routes */}
        <Route path="/doctor-dashboard" element={<DoctorDashboardLayout />}>
          <Route index element={<DoctorDashboardHome />} />
          <Route path="profile" element={<DoctorProfile />} />
          <Route path="students" element={<StudentsDashboardHome />} />
          <Route path="medical-events" element={<MedicalEventsPage />} />
          <Route path="vaccinations" element={<VaccinationsPage />} />
          <Route path="checkups" element={<CheckupsPage />} />
          <Route path="medications" element={<MedicationsPage />} />
          <Route path="reports" element={<ReportDashboard />} />
          <Route path="settings" element={<SettingsDashboard />} />
          {/* Add more doctor-specific routes here */}
        </Route>
      </Routes>
    </NotificationProvider>
  );
};
export default App; 