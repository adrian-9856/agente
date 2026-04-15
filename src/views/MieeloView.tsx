import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  TrendingUp, 
  Users, 
  ArrowRight, 
  Calendar, 
  UserCheck, 
  Sparkles,
  Lightbulb
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const MieeloView = () => {
  return (
    <div className="min-h-screen p-12 lg:p-16">
      <TopBar 
        title="Proyectos Internos" 
        subtitle={
          <span className="small-caps !text-accent">Internal Innovation</span>
        }
      />

      <div className="max-w-6xl mx-auto">
        <header className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-4">
              <p className="serif text-2xl text-primary/90 max-w-2xl leading-relaxed">
                Impulsando la innovación interna y la mejora continua de nuestros procesos institucionales a través de la colaboración creativa.
              </p>
            </div>
            <div className="w-full md:w-80 border border-outline p-8 card-gradient">
              <div className="flex justify-between items-center mb-6">
                <span className="small-caps !text-primary">Fase de Proyecto</span>
                <span className="text-3xl font-light text-accent">02</span>
              </div>
              <div className="w-full h-px bg-outline relative">
                <div className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_8px_var(--color-accent)] transition-all duration-1000" style={{ width: '40%' }}></div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Mission & Vision */}
          <section className="md:col-span-8 border border-outline p-12 card-gradient">
            <h3 className="small-caps !text-primary mb-10">Nuestra Misión</h3>
            <div className="space-y-12">
              <MissionItem 
                title="Crecimiento Sostenible" 
                desc="Desarrollando flujos de trabajo eficientes que optimizan los recursos institucionales." 
                icon={TrendingUp}
              />
              <MissionItem 
                title="Cultura de Equipo" 
                desc="Asegurando que cada iniciativa fortalezca el ecosistema interno y a sus colaboradores." 
                icon={Users}
              />
              <MissionItem 
                title="Innovación de Procesos" 
                desc="Aplicando soluciones modernas a los desafíos operativos de la organización." 
                icon={Lightbulb}
              />
            </div>
          </section>

          {/* Sidebar */}
          <div className="md:col-span-4 space-y-12">
            {/* Join CTA */}
            <div className="border border-outline p-10 card-gradient relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="small-caps mb-8">Participa</h3>
                <p className="serif text-xl text-primary/90 leading-relaxed mb-8">
                  ¿Tienes una idea para mejorar un proceso interno?
                </p>
                <button className="w-full py-4 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center justify-center gap-2">
                  <ArrowRight size={14} />
                  Proponer Proyecto
                </button>
              </div>
            </div>

            {/* Program Highlights */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Destacados</h3>
              <div className="space-y-6">
                <HighlightItem title="Fondo de Innovación" desc="Acceso a presupuesto para proyectos piloto validados." />
                <HighlightItem title="Mentoría Interna" desc="Sesiones semanales con líderes de departamento." />
                <HighlightItem title="Reconocimiento" desc="Premios anuales a la excelencia e innovación interna." />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MissionItem = ({ title, desc, icon: Icon }: any) => (
  <div className="flex gap-8">
    <div className="w-12 h-12 flex items-center justify-center bg-surface-container border border-outline shrink-0">
      <Icon className="text-accent" size={20} />
    </div>
    <div>
      <h4 className="font-light text-primary uppercase tracking-widest text-sm mb-2">{title}</h4>
      <p className="serif text-sm text-on-surface-variant leading-relaxed">{desc}</p>
    </div>
  </div>
);

const HighlightItem = ({ title, desc }: any) => (
  <div>
    <h4 className="font-bold text-primary text-xs uppercase tracking-widest mb-1">{title}</h4>
    <p className="serif text-xs text-on-surface-variant">{desc}</p>
  </div>
);
