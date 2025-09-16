// src/components/layout/AppLayout.tsx
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useAuthStore } from '../../features/auth/store';

export default function AppLayout() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const [open, setOpen] = useState(false);

  useEffect(() => { void hydrate(); }, [hydrate]);

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar isOpen={open} onClose={() => setOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Topbar onMenuClick={() => setOpen((v) => !v)} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
