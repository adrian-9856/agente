import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Download, 
  Share2, 
  Verified, 
  Network, 
  MessageSquare, 
  Users,
  ArrowRight,
  MapPin
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const CCIView = () => {
  return (
    <div className="min-h-screen p-12 lg:p-16">
      <TopBar 
        title="Cultura Corporativa" 
        subtitle={
          <span className="small-caps !text-accent">Institutional Values</span>
        }
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Main Content */}
          <section className="md:col-span-8 space-y-12">
            {/* Culture Initiatives */}
            <div className="border border-outline p-12 card-gradient">
              <h3 className="small-caps !text-primary mb-10">Iniciativas de Cultura</h3>
              <div className="space-y-8">
                <ProjectItem 
                  title="Programa de Mentores" 
                  location="Sede Central" 
                  impact="40+ Colaboradores" 
                  status="En Curso"
                />
                <ProjectItem 
                  title="Voluntariado Corporativo" 
                  location="Comunidad Local" 
                  impact="120+ Beneficiarios" 
                  status="Completado"
                />
              </div>
            </div>

            {/* Impact Map Placeholder */}
            <div className="border border-outline p-12 card-gradient aspect-video flex flex-col items-center justify-center text-center">
              <MapPin className="text-accent mb-6" size={48} />
              <h3 className="small-caps !text-primary mb-4">Mapa de Alcance Institucional</h3>
              <p className="serif text-sm text-on-surface-variant max-w-md">
                Visualizando nuestra presencia y el impacto de nuestra cultura organizacional en la región.
              </p>
            </div>
          </section>

          {/* Sidebar */}
          <div className="md:col-span-4 space-y-12">
            {/* Culture Metrics */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Métricas de Cultura</h3>
              <div className="space-y-10">
                <MetricItem label="Colaboradores Activos" value="450" />
                <MetricItem label="Alianzas Estratégicas" value="12" />
                <MetricItem label="Eventos Internos" value="84" />
              </div>
            </div>

            {/* Recent Updates */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Actualizaciones</h3>
              <div className="space-y-6">
                <UpdateItem title="Nueva Alianza" date="Oct 15" />
                <UpdateItem title="Éxito en Taller" date="Oct 10" />
                <UpdateItem title="Campaña de Valores" date="Oct 02" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectItem = ({ title, location, impact, status }: any) => (
  <div className="flex items-center justify-between p-6 border border-outline hover:border-accent/40 transition-all group">
    <div>
      <h4 className="font-light text-primary uppercase tracking-widest text-xs mb-1">{title}</h4>
      <div className="serif text-[10px] text-on-surface-variant">{location} • {impact}</div>
    </div>
    <div className="small-caps !text-[8px]">{status}</div>
  </div>
);

const MetricItem = ({ label, value }: any) => (
  <div className="text-center">
    <div className="text-4xl font-extralight text-primary tracking-tighter mb-2">{value}</div>
    <div className="small-caps !text-[8px]">{label}</div>
  </div>
);

const UpdateItem = ({ title, date }: any) => (
  <div className="flex justify-between items-center">
    <h4 className="font-light text-primary text-[10px] uppercase tracking-widest">{title}</h4>
    <span className="small-caps !text-[8px]">{date}</span>
  </div>
);
