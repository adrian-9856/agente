import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  ChevronRight, 
  CheckCircle2, 
  FileText, 
  PlayCircle, 
  BookOpen, 
  FolderArchive,
  ArrowRight,
  MapPin,
  Laptop,
  Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const EducationView = () => {
  return (
    <div className="min-h-screen p-12 lg:p-16">
      <TopBar 
        title="Capacitación Profesional" 
        subtitle={
          <span className="small-caps !text-accent">Professional Development</span>
        }
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Training Status */}
          <section className="md:col-span-8 space-y-12">
            <div className="border border-outline p-12 card-gradient">
              <h3 className="small-caps !text-primary mb-10">Estado de Capacitación</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
                <StatusMetric label="Promedio" value="3.8" />
                <StatusMetric label="Módulos" value="48/60" />
                <StatusMetric label="Asistencia" value="96%" />
              </div>
            </div>

            {/* Resource Library */}
            <div className="border border-outline p-12 card-gradient">
              <div className="flex justify-between items-center mb-10">
                <h3 className="small-caps !text-primary">Biblioteca de Recursos</h3>
                <button className="small-caps hover:text-primary transition-colors">Ver Todo</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <ResourceCard title="Gestión de Proyectos" type="PDF" size="4.2 MB" />
                <ResourceCard title="Ética Profesional" type="Video" size="128 MB" />
                <ResourceCard title="Inglés Técnico" type="Audio" size="18 MB" />
                <ResourceCard title="Alfabetización Digital" type="PDF" size="2.1 MB" />
              </div>
            </div>
          </section>

          {/* Sidebar */}
          <div className="md:col-span-4 space-y-12">
            {/* Upcoming Evaluations */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Próximas Evaluaciones</h3>
              <div className="space-y-8">
                <ExamItem subject="Liderazgo" date="Oct 24" time="09:00" />
                <ExamItem subject="Redacción Técnica" date="Oct 28" time="14:30" />
              </div>
            </div>

            {/* Enrolled Courses */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Cursos Inscritos</h3>
              <div className="space-y-6">
                <CourseItem name="Estructuras de Datos" progress={85} />
                <CourseItem name="Desarrollo Web" progress={45} />
                <CourseItem name="Sistemas de Bases de Datos" progress={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusMetric = ({ label, value }: any) => (
  <div className="text-center">
    <div className="small-caps mb-4">{label}</div>
    <div className="text-5xl font-extralight text-primary tracking-tighter">{value}</div>
  </div>
);

const ResourceCard = ({ title, type, size }: any) => (
  <div className="p-6 border border-outline hover:border-accent/40 transition-all cursor-pointer flex items-center gap-6 group">
    <div className="w-12 h-12 flex items-center justify-center bg-surface-container border border-outline group-hover:border-accent/40 transition-all">
      <BookOpen className="text-on-surface-variant group-hover:text-accent" size={18} />
    </div>
    <div>
      <h4 className="font-light text-primary uppercase tracking-widest text-xs mb-1">{title}</h4>
      <div className="serif text-[10px] text-on-surface-variant">{type} • {size}</div>
    </div>
  </div>
);

const ExamItem = ({ subject, date, time }: any) => (
  <div className="flex items-center gap-6">
    <div className="w-10 h-10 flex items-center justify-center bg-surface-container border border-outline">
      <Calendar className="text-accent" size={16} />
    </div>
    <div>
      <h4 className="font-bold text-primary text-xs uppercase tracking-widest">{subject}</h4>
      <p className="serif text-xs text-on-surface-variant mt-1">{date} at {time}</p>
    </div>
  </div>
);

const CourseItem = ({ name, progress }: any) => (
  <div className="space-y-3">
    <div className="flex justify-between items-center">
      <h4 className="font-light text-primary text-[10px] uppercase tracking-widest">{name}</h4>
      <span className="small-caps !text-[8px]">{progress}%</span>
    </div>
    <div className="w-full h-px bg-outline relative">
      <div className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_8px_var(--color-accent)]" style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);
