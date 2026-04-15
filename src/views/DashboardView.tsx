import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Briefcase, 
  GraduationCap, 
  Heart, 
  Star, 
  CheckCircle2, 
  Bot, 
  ArrowRight,
  Rocket,
  MoreVertical,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';

const impactData = [
  { name: 'Jan', value: 40 },
  { name: 'Feb', value: 65 },
  { name: 'Mar', value: 85 },
  { name: 'Apr', value: 55 },
  { name: 'May', value: 70 },
  { name: 'Jun', value: 45 },
  { name: 'Jul', value: 90 },
];

export const DashboardView = () => {
  return (
    <div className="min-h-screen p-12 lg:p-16">
      <TopBar 
        title="Panel de Colaborador" 
        subtitle={
          <div className="flex items-center gap-6 mb-4">
            <div className="small-caps !text-accent">ID: [creamos_id]</div>
            <div className="flex items-center gap-2">
              <div className="status-dot"></div>
              <span className="small-caps !text-primary">Estado: Activo</span>
            </div>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-12">
        {/* Bento Progress Grid */}
        <div className="col-span-12 lg:col-span-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProgramCard 
              title="Integración de Staff" 
              progress={75} 
              status="Completado" 
              date="12 Oct" 
              icon={Briefcase}
              detail="Fase de Onboarding"
            />
            <ProgramCard 
              title="Capacitación Profesional" 
              progress={40} 
              status="En Proceso" 
              date="12 Oct" 
              icon={GraduationCap}
              detail="Módulo I"
            />
            <ProgramCard 
              title="Bienestar del Staff" 
              progress={10} 
              status="Pendiente" 
              date="12 Oct" 
              icon={Heart}
              detail="Sesión 04"
            />
            
            {/* AI Assistant Card */}
            <div className="border border-outline p-10 card-gradient flex flex-col justify-between h-[280px] relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Bot className="text-accent" size={18} />
                  <span className="small-caps">Asistente IA</span>
                </div>
                <p className="serif text-xl text-primary/90 leading-relaxed">
                  "Tu progreso en Integración de Staff es ejemplar. Estás a solo un paso de tu próxima meta profesional."
                </p>
              </div>
              <button className="flex items-center gap-3 text-primary font-bold text-[10px] uppercase tracking-[0.2em] group">
                Hablar con IA 
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
              </button>
            </div>
          </div>

          {/* Impact Visualization */}
          <div className="border border-outline p-12 card-gradient">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
              <div>
                <div className="small-caps mb-2">Visualización</div>
                <h2 className="text-3xl font-light text-primary tracking-tight">Desempeño Interno</h2>
              </div>
              <div className="flex gap-4">
                <button className="small-caps !text-on-surface-variant hover:text-primary transition-colors">Día</button>
                <button className="small-caps !text-primary border-b border-primary pb-1">Mes</button>
              </div>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={impactData}>
                  <Bar dataKey="value">
                    {impactData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.value === 85 ? '#c5a059' : 'rgba(255,255,255,0.1)'} 
                        className="hover:fill-primary transition-colors cursor-pointer"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sidebar Milestones */}
        <div className="col-span-12 lg:col-span-4">
          <div className="border border-outline p-10 card-gradient sticky top-12">
            <h2 className="small-caps !text-primary mb-10 flex items-center justify-between">
              Hitos Alcanzados
              <MoreVertical className="text-on-surface-variant cursor-pointer" size={16} />
            </h2>
            <div className="relative space-y-12">
              {/* Vertical Line */}
              <div className="absolute left-[3px] top-2 bottom-2 w-px bg-outline"></div>
              
              <MilestoneItem 
                title="Onboarding" 
                desc="Procesos administrativos completados." 
                date="Sep 12" 
                completed 
              />
              <MilestoneItem 
                title="Taller de Cultura" 
                desc="Valores institucionales validados." 
                date="Oct 01" 
                completed 
              />
              <MilestoneItem 
                title="Evaluación de Desempeño" 
                desc="Revisión trimestral." 
                date="Próximo" 
                active 
              />
            </div>

            <div className="mt-16 pt-10 border-t border-outline">
              <div className="small-caps mb-6">Meta Mensual</div>
              <div className="flex items-center gap-4 mb-4">
                <Rocket className="text-accent" size={18} />
                <span className="text-sm font-light text-primary uppercase tracking-widest">Cerrar fase de capacitación</span>
              </div>
              <div className="w-full h-px bg-outline relative">
                <div className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_8px_var(--color-accent)]" style={{ width: '60%' }}></div>
              </div>
              <div className="flex justify-between mt-3">
                <span className="small-caps">Progreso</span>
                <span className="small-caps !text-primary">60%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProgramCard = ({ title, progress, status, date, icon: Icon, detail }: any) => (
  <div className="border border-outline p-10 card-gradient flex flex-col justify-between h-[280px] transition-all hover:border-accent/30 group cursor-pointer">
    <div>
      <div className="flex justify-between items-start mb-6">
        <div className="small-caps">{status}</div>
        <Icon className="text-on-surface-variant group-hover:text-accent transition-colors" size={18} />
      </div>
      <h3 className="text-2xl font-light text-primary mb-2">{title}</h3>
      <div className="serif text-on-surface-variant">{detail}</div>
    </div>
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <div className="small-caps !text-primary">{progress}%</div>
        <div className="bg-primary text-on-primary px-3 py-1 text-[9px] font-bold uppercase tracking-widest">
          {progress === 100 ? 'Finalizado' : 'Activo'}
        </div>
      </div>
      <div className="w-full h-px bg-outline relative">
        <div 
          className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_8px_var(--color-accent)] transition-all duration-1000" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  </div>
);

const MilestoneItem = ({ title, desc, date, completed, active }: any) => (
  <div className="relative flex gap-8">
    <div className={cn(
      "z-10 mt-1.5",
      completed ? "status-dot" : active ? "h-1.5 w-1.5 rounded-full border border-accent" : "h-1.5 w-1.5 rounded-full bg-outline"
    )}></div>
    <div className="flex-1">
      <div className="flex justify-between items-start mb-1">
        <h4 className={cn("text-sm font-light uppercase tracking-widest", completed ? "text-primary" : "text-on-surface-variant")}>{title}</h4>
        <span className="small-caps !text-[8px]">{date}</span>
      </div>
      <p className="serif text-sm text-on-surface-variant leading-relaxed">{desc}</p>
    </div>
  </div>
);
