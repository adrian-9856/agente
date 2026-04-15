import React from 'react';
import { Bell, Settings, Search } from 'lucide-react';

export const TopBar = ({ title, subtitle }: { title: string; subtitle?: React.ReactNode }) => {
  return (
    <header className="flex justify-between items-center mb-16 pb-8 border-b border-outline">
      <div>
        {subtitle && <div className="mb-3">{subtitle}</div>}
        <h1 className="text-5xl font-light text-primary tracking-tight">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-8">
        <div className="relative">
          <button className="text-on-surface-variant hover:text-primary transition-all">
            <Bell size={18} />
          </button>
          <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_var(--color-accent)]"></div>
        </div>
        <div className="flex items-center gap-6 pl-8 border-l border-outline">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="User profile"
            className="w-10 h-10 rounded-full object-cover grayscale brightness-125"
            referrerPolicy="no-referrer"
          />
          <button className="text-on-surface-variant hover:text-primary transition-all">
            <Settings size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};
