import React from 'react';
import { Fingerprint, LayoutGrid, Verified, Activity, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export const LandingView = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col items-center relative overflow-hidden">
      {/* Header */}
      <header className="w-full max-w-[1440px] mx-auto px-12 py-16 flex justify-between items-center border-b border-outline">
        <div className="flex items-center gap-4">
          <span className="text-2xl tracking-[0.3em] font-light text-primary uppercase">Impact</span>
        </div>
        <div className="small-caps">Access Portal • v2.4</div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center w-full max-w-4xl px-12 -mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="small-caps !text-accent mb-6">Institutional Authority</div>
          <h1 className="text-[82px] font-extralight text-primary tracking-tighter leading-[0.9] mb-8">
            Hola, <span className="serif">Colaborador</span>.
          </h1>
          <p className="text-on-surface-variant font-light text-xl max-w-xl mx-auto leading-relaxed">
            Ingrese su código de colaborador para acceder a su portal de gestión y desarrollo profesional.
          </p>
        </motion.div>

        {/* Search Input */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-xl relative"
        >
          <div className="relative border border-outline bg-surface-container p-2 flex flex-col md:flex-row items-center gap-2 transition-all duration-500 hover:border-accent/40">
            <div className="flex-grow w-full relative">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-accent">
                <Fingerprint size={20} />
              </div>
              <input 
                className="w-full pl-14 pr-6 py-5 bg-transparent border-none text-xl font-light text-primary focus:ring-0 transition-all placeholder:text-outline placeholder:font-extralight outline-none"
                placeholder="creamos_id"
                type="text"
                onKeyDown={(e) => e.key === 'Enter' && navigate('/dashboard')}
              />
            </div>
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full md:w-auto bg-primary text-on-primary px-12 py-5 font-bold text-xs uppercase tracking-[0.2em] hover:opacity-90 transition-all active:scale-95"
            >
              Consultar
            </button>
          </div>
        </motion.div>

        {/* Info Cards */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-3xl">
          <div className="border border-outline p-10 card-gradient flex flex-col justify-between h-[260px] transition-all hover:border-accent/30">
            <div>
              <div className="small-caps mb-4">Seguridad</div>
              <h3 className="text-2xl font-light text-primary">Identidad <br />Protegida</h3>
            </div>
            <div className="flex justify-between items-end">
              <div className="serif text-lg text-on-surface-variant">Encriptado</div>
              <div className="bg-primary text-on-primary px-3 py-1 text-[9px] font-bold uppercase tracking-widest">Activo</div>
            </div>
          </div>
          <div className="border border-outline p-10 card-gradient flex flex-col justify-between h-[260px] transition-all hover:border-accent/30">
            <div>
              <div className="small-caps mb-4">Seguimiento</div>
              <h3 className="text-2xl font-light text-primary">Impacto <br />Institucional</h3>
            </div>
            <div className="flex justify-between items-end">
              <div className="serif text-lg text-on-surface-variant">Real-time</div>
              <div className="bg-primary text-on-primary px-3 py-1 text-[9px] font-bold uppercase tracking-widest">Verificado</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-12 border-t border-outline flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="status-dot"></div>
          <div className="small-caps !text-primary">Soporte Activo: Marc</div>
        </div>
        <div className="small-caps">Guatemala City • 24.0°C</div>
        <nav className="flex gap-10">
          <a className="small-caps !text-primary border-b border-primary pb-1" href="#">Privacidad</a>
          <a className="small-caps hover:text-primary transition-colors" href="#">Términos</a>
          <a className="small-caps hover:text-primary transition-colors" href="#">Soporte</a>
        </nav>
      </footer>
    </div>
  );
};
