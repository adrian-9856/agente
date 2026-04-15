import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  MoreHorizontal,
  Save
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const EmotionalSupportView = () => {
  return (
    <div className="min-h-screen p-12 lg:p-16">
      <TopBar 
        title="Bienestar del Staff" 
        subtitle={
          <span className="small-caps !text-accent">Wellness & Growth</span>
        }
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Main Content */}
          <section className="md:col-span-8 space-y-12">
            {/* Session Schedule */}
            <div className="border border-outline p-12 card-gradient">
              <h3 className="small-caps !text-primary mb-10">Sesiones Programadas</h3>
              <div className="space-y-8">
                <SessionItem 
                  title="Asesoría Individual" 
                  date="Oct 22" 
                  time="10:00 AM" 
                  mentor="Dra. Ana Sofia" 
                  status="Confirmado"
                />
                <SessionItem 
                  title="Taller Grupal" 
                  date="Oct 25" 
                  time="04:00 PM" 
                  mentor="Lic. Roberto" 
                  status="Próximo"
                />
              </div>
            </div>

            {/* Reflection Prompt */}
            <div className="border border-outline p-12 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Reflexión Diaria</h3>
              <p className="serif text-2xl text-primary/90 leading-relaxed mb-10">
                "¿Qué pequeño paso diste hoy hacia tu bienestar emocional que te hace sentir orgulloso?"
              </p>
              <div className="relative">
                <textarea 
                  className="w-full bg-surface-container border border-outline p-8 font-light text-primary focus:border-accent/40 outline-none transition-all min-h-[160px]"
                  placeholder="Escribe tu reflexión aquí..."
                ></textarea>
                <button className="absolute bottom-6 right-6 small-caps !text-accent hover:text-primary transition-colors">Guardar</button>
              </div>
            </div>
          </section>

          {/* Sidebar */}
          <div className="md:col-span-4 space-y-12">
            {/* Emergency Contacts */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Soporte de Emergencia</h3>
              <div className="space-y-6">
                <ContactItem name="Línea de Crisis" phone="+502 2200-0000" />
                <ContactItem name="Recursos Humanos" phone="+502 5500-1122" />
              </div>
            </div>

            {/* Workshop Log */}
            <div className="border border-outline p-10 card-gradient">
              <h3 className="small-caps !text-primary mb-8">Registro de Talleres</h3>
              <div className="space-y-6">
                <LogItem title="Manejo de Estrés" date="Oct 05" />
                <LogItem title="Resolución de Conflictos" date="Sep 28" />
                <LogItem title="Mindfulness" date="Sep 14" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SessionItem = ({ title, date, time, mentor, status }: any) => (
  <div className="flex items-center justify-between p-6 border border-outline hover:border-accent/40 transition-all group">
    <div className="flex items-center gap-6">
      <div className="w-12 h-12 flex items-center justify-center bg-surface-container border border-outline group-hover:border-accent/40 transition-all">
        <Calendar className="text-accent" size={18} />
      </div>
      <div>
        <h4 className="font-light text-primary uppercase tracking-widest text-xs mb-1">{title}</h4>
        <div className="serif text-[10px] text-on-surface-variant">{mentor} • {date} at {time}</div>
      </div>
    </div>
    <div className="small-caps !text-[8px]">{status}</div>
  </div>
);

const ContactItem = ({ name, phone }: any) => (
  <div className="flex items-center gap-6">
    <div className="w-10 h-10 flex items-center justify-center bg-surface-container border border-outline">
      <Phone className="text-accent" size={16} />
    </div>
    <div>
      <h4 className="font-bold text-primary text-xs uppercase tracking-widest">{name}</h4>
      <p className="serif text-xs text-on-surface-variant mt-1">{phone}</p>
    </div>
  </div>
);

const LogItem = ({ title, date }: any) => (
  <div className="flex justify-between items-center">
    <h4 className="font-light text-primary text-[10px] uppercase tracking-widest">{title}</h4>
    <span className="small-caps !text-[8px]">{date}</span>
  </div>
);
