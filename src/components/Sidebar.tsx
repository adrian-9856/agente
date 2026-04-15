import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutGrid, 
  Users, 
  Milestone, 
  BarChart3, 
  MessageSquare, 
  HelpCircle, 
  LogOut,
  Briefcase,
  GraduationCap,
  Heart,
  Users2,
  Building2,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const Sidebar = () => {
  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface flex flex-col py-10 border-r border-outline z-40">
      <div className="mb-12 px-8">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl tracking-[0.2em] font-light text-primary uppercase">Impact</h2>
          <div className="small-caps !text-accent">Institutional Authority</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        <div className="px-8 mb-4">
          <h3 className="small-caps">Main Menu</h3>
        </div>
        <SidebarLink to="/dashboard" icon={LayoutGrid} label="Overview" />
        <SidebarLink to="/staff" icon={Users} label="Staff Directory" />
        <SidebarLink to="/milestones" icon={Milestone} label="Milestones" />
        <SidebarLink to="/analytics" icon={BarChart3} label="Analytics" />
        <SidebarLink to="/messages" icon={MessageSquare} label="Messages" />

        <div className="pt-10">
          <div className="px-8 mb-4">
            <h3 className="small-caps">Internal Programs</h3>
          </div>
          <SidebarLink to="/programs/labor" icon={Briefcase} label="Staff Integration" />
          <SidebarLink to="/programs/education" icon={GraduationCap} label="Professional Training" />
          <SidebarLink to="/programs/emotional" icon={Heart} label="Staff Wellness" />
          <SidebarLink to="/programs/mieelo" icon={Users2} label="Internal Projects" />
          <SidebarLink to="/programs/cci" icon={Building2} label="Corporate Culture" />
        </div>
      </nav>

      <div className="mt-auto px-8 space-y-6">
        <button className="w-full py-4 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-[0.2em] hover:opacity-90 transition-all flex items-center justify-center gap-2">
          <Plus size={14} />
          New Report
        </button>
        <div className="space-y-3">
          <a href="#" className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors text-[10px] uppercase tracking-widest">
            <HelpCircle size={14} />
            Help Center
          </a>
          <a href="/" className="flex items-center gap-3 text-on-surface-variant hover:text-accent transition-colors text-[10px] uppercase tracking-widest">
            <LogOut size={14} />
            Logout
          </a>
        </div>
      </div>
    </aside>
  );
};

const SidebarLink = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      cn(
        "flex items-center gap-4 px-8 py-4 transition-all duration-300 text-[11px] uppercase tracking-[0.15em]",
        isActive 
          ? "text-primary border-r-2 border-primary bg-surface-container" 
          : "text-on-surface-variant hover:text-primary hover:bg-surface-container/30"
      )
    }
  >
    <Icon size={16} />
    <span>{label}</span>
  </NavLink>
);
