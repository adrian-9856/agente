import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Check, 
  Circle, 
  MessageSquare, 
  Calendar, 
  Users, 
  Library,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export const LaborInclusionView = () => {
  return (
    <div className="min-h-screen p-12 lg:p-16">
      <TopBar 
        title="Integración de Staff" 
        subtitle={
          <span className="small-caps !text-accent">Active Initiative</span>
        }
      />

      <div className="max-w-6xl mx-auto">
        <header className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-4">
              <p className="serif text-2xl text-primary/90 max-w-2xl leading-relaxed">
                Fortaleciendo nuestra cultura institucional a través de un proceso de integración estructurado y desarrollo profesional continuo.
              </p>
            </div>
            <div className="w-full md:w-80 border border-outline p-8 card-gradient">
              <div className="flex justify-between items-center mb-6">
                <span className="small-caps !text-primary">Progreso de Integración</span>
                <span className="text-3xl font-light text-accent">75%</span>
              </div>
              <div className="w-full h-px bg-outline relative">
                <div className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_8px_var(--color-accent)] transition-all duration-1000" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Milestone Tracking */}
          <section className="md:col-span-8 border border-outline p-12 card-gradient">
            <h3 className="small-caps !text-primary mb-10">Seguimiento de Onboarding</h3>
            <div className="space-y-8">
              <TaskItem 
                title="Contrato firmado" 
                desc="Documentación administrativa y legal completada y validada." 
                status="Completado" 
                completed 
              />
              <TaskItem 
                title="Inducción técnica" 
                desc="Capacitación en herramientas internas y flujos de trabajo institucionales." 
                status="Completado" 
                completed 
              />
              <TaskItem 
                title="Reunión de equipo" 
                desc="Presentación formal con el departamento y asignación de mentor interno." 
                status="Próximo" 
              />
              <TaskItem 
                title="Taller de Cultura" 
                desc="Inmersión en los valores, misión y visión de la organización." 
                status="Programado" 
              />
            </div>
          </section>

          {/* Sidebar Cards */}
          <div className="md:col-span-4 space-y-12">
            {/* Mentor Card */}
            <div className="border border-outline p-10 card-gradient relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="small-caps mb-8">Coordinador de Onboarding</h3>
                <div className="flex items-center gap-6 mb-8">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" 
                    alt="Elena Rodriguez" 
                    className="w-16 h-16 rounded-full object-cover grayscale brightness-125 border border-outline"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="text-xl font-light text-primary">Elena Rodriguez</div>
                    <div className="small-caps !text-[8px]">Sr. Talent Consultant (HR)</div>
                  </div>
                </div>
                <p className="serif text-primary/80 leading-relaxed mb-8">"Tu integración está siendo excepcional. El equipo está muy entusiasmado con tu llegada."</p>
                <button className="w-full py-4 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center justify-center gap-2">
                  <MessageSquare size={14} />
                  Enviar Mensaje
                </button>
              </div>
            </div>

            {/* Strategic Next Steps */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Próximos Pasos</h3>
              <div className="space-y-6">
                <NextStep number="01" title="Revisión de Metas" desc="Define tus objetivos trimestrales con tu supervisor." />
                <NextStep number="02" title="Acceso a Sistemas" desc="Valida tus credenciales para el portal de gestión interna." />
                <NextStep number="03" title="Reporte Mensual" desc="Lee el boletín interno sobre logros institucionales." />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard icon={Calendar} value="14 Días" label="Para Evaluación" />
          <StatCard icon={Users} value="8 Colegas" label="En tu Departamento" />
          <StatCard icon={Library} value="12 Recursos" label="En la Intranet" />
        </div>
      </div>
    </div>
  );
};

const TaskItem = ({ title, desc, status, completed }: any) => (
  <div className={cn(
    "flex items-start gap-6 p-6 border border-transparent transition-all",
    completed ? "bg-surface-container" : "hover:border-outline cursor-pointer group"
  )}>
    <div className={cn(
      "mt-1",
      completed ? "status-dot" : "h-1.5 w-1.5 rounded-full border border-outline group-hover:border-accent"
    )}></div>
    <div className="flex-1">
      <div className="font-light text-primary uppercase tracking-widest text-sm mb-1">{title}</div>
      <p className="serif text-sm text-on-surface-variant">{desc}</p>
    </div>
    <span className="small-caps !text-[8px]">{status}</span>
  </div>
);

const NextStep = ({ number, title, desc }: any) => (
  <div className="flex gap-6">
    <div className="text-2xl font-extralight text-accent font-serif">{number}</div>
    <div>
      <h4 className="font-bold text-primary text-xs uppercase tracking-widest">{title}</h4>
      <p className="serif text-xs text-on-surface-variant mt-1">{desc}</p>
    </div>
  </div>
);

const StatCard = ({ icon: Icon, value, label }: any) => (
  <div className="border border-outline p-10 card-gradient flex flex-col items-center text-center">
    <Icon className="text-accent mb-6" size={24} />
    <div className="text-4xl font-extralight text-primary tracking-tighter">{value}</div>
    <p className="small-caps mt-4">{label}</p>
  </div>
);
