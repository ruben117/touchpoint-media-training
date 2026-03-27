import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, Settings, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Calendar, label: 'Sesiones', path: '/sessions' },
    { icon: Users, label: 'Usuarios', path: '/users' },
    { icon: Settings, label: 'Configuración', path: '/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col py-8 bg-surface-container-low w-64 z-50 border-r border-outline-variant/30">
      <div className="px-8 mb-10">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <LayoutDashboard className="text-on-primary w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-black text-on-surface">Touchpoint</h1>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-primary">Media Training</p>
          </div>
        </Link>
      </div>
      <nav className="flex-1 space-y-2 px-4">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/sessions' && location.pathname.startsWith('/sessions'));
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm uppercase tracking-widest transition-all duration-200 ${
                isActive
                  ? 'text-primary bg-primary-container'
                  : 'text-on-surface-variant opacity-70 hover:opacity-100 hover:bg-surface-variant/50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-6 mt-auto">
        <div className="pt-6 border-t border-outline-variant/30">
          <a className="flex items-center gap-3 text-on-surface-variant opacity-60 px-4 py-3 hover:opacity-100 text-xs font-semibold uppercase tracking-widest" href="#">
            <HelpCircle className="w-4 h-4" />
            <span>Help Center</span>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
