import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { AdminProtectedRoute } from '../../components/admin/AdminProtectedRoute';
import { NotFound } from '../NotFound';
import { AdminDashboard } from './AdminDashboard';
import { AdminGames } from './AdminGames';
import { AdminGameForm } from './AdminGameForm';
import { AdminGameImport } from './AdminGameImport';
import { AdminEnquiries } from './AdminEnquiries';
import { AdminAuditLogs } from './AdminAuditLogs';
import { AdminLogin } from './AdminLogin';

const secure = (page: React.ReactNode) => <AdminProtectedRoute>{page}</AdminProtectedRoute>;

/** The admin area. It is downloaded only when somebody opens it. */
const AdminRoutes: React.FC = () => (
  <>
    <SEO title="Admin" noIndex />
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route index element={secure(<AdminDashboard />)} />
      <Route path="games" element={secure(<AdminGames />)} />
      <Route path="games/new" element={secure(<AdminGameForm isNew={true} />)} />
      <Route path="games/:id/edit" element={secure(<AdminGameForm isNew={false} />)} />
      <Route path="games/import" element={secure(<AdminGameImport />)} />
      <Route path="enquiries" element={secure(<AdminEnquiries />)} />
      <Route path="audit" element={secure(<AdminAuditLogs />)} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export default AdminRoutes;
