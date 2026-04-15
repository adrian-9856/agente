import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { LandingView } from './views/LandingView';
import { DashboardView } from './views/DashboardView';
import { LaborInclusionView } from './views/LaborInclusionView';
import { EducationView } from './views/EducationView';
import { EmotionalSupportView } from './views/EmotionalSupportView';
import { MieeloView } from './views/MieeloView';
import { CCIView } from './views/CCIView';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  if (isLanding) return <>{children}</>;

  return (
    <div className="flex bg-surface min-h-screen">
      <Sidebar />
      <main className="flex-1 lg:ml-64 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingView />} />
          <Route path="/dashboard" element={<DashboardView />} />
          <Route path="/programs/labor" element={<LaborInclusionView />} />
          <Route path="/programs/education" element={<EducationView />} />
          <Route path="/programs/emotional" element={<EmotionalSupportView />} />
          <Route path="/programs/mieelo" element={<MieeloView />} />
          <Route path="/programs/cci" element={<CCIView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
