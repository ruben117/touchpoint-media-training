import React from 'react';
import { Search, Bell, Settings as SettingsIcon } from 'lucide-react';

const TopBar = () => {
  return (
    <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 border-b border-outline-variant/30 bg-surface/80 backdrop-blur-md z-40">
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50 w-4 h-4" />
          <input
            className="bg-surface-container-highest border-none rounded-full py-2 pl-10 pr-6 text-sm w-80 focus:ring-2 focus:ring-primary/30 placeholder:text-on-surface-variant/50 text-on-surface"
            placeholder="Buscar métricas o informes..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant opacity-70 hover:opacity-100 hover:bg-surface-variant/50 transition-colors rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full"></span>
          </button>
          <button className="p-2 text-on-surface-variant opacity-70 hover:opacity-100 hover:bg-surface-variant/50 transition-colors rounded-full">
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="h-8 w-[1px] bg-outline-variant/50 mx-2"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold text-on-surface">Admin User</p>
            <p className="text-[10px] text-primary font-bold tracking-widest">PREMIUM ACCOUNT</p>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="Admin Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYsxyrWWbYrGEnqHmJEZ7FpwhnZpkZC5y0QfQ4CQYpWHUfz1Z2ebhv_LvfgRsTolvgLOc__B7hWkiOFQRJMfgXzmubzLFQffEy0IBWx13tGxfXEVyQIlSxoFipBMbVdsSUDtZSLN1BwidaN3ws7n0TqxaG8JOdhO6p69NLpK4vk26oYl01Vd-SjY0Hta-QbZAUuZu8hvYtaxcG-MCAV7xnCB7QTa7h0-zZrkyOVBrNDSdCi_53JngTsDPjQ9sQqyTwQgQsvSixLeiX"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
