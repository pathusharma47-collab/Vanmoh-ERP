import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Leads } from './pages/Leads';
import { Tasks } from './pages/Tasks';
import { CustomersList } from './pages/CustomersList';
import { Customers } from './pages/Customers';
import { Employees } from './pages/Employees';
import { Escalations } from './pages/Escalations';
import { Teams } from './pages/Teams';
import { Vendors } from './pages/Vendors';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { DataProvider } from './store/DataContext';

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="leads" element={<Leads />} />
            <Route path="customers" element={<CustomersList />} />
            <Route path="customers/:id" element={<Customers />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="employees" element={<Employees />} />
            <Route path="escalations" element={<Escalations />} />
            <Route path="teams" element={<Teams />} />
            <Route path="vendors" element={<Vendors />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
