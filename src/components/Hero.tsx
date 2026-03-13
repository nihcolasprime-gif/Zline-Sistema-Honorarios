import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, PieChart, Users } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium mb-8"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Sistema de Gestão para Escritórios de Advocacia</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6"
          >
            Inteligência Financeira e Operacional
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-600 mb-10 leading-relaxed"
          >
            Uma plataforma completa em React (SPA) para gestão de fluxo de caixa, rateio automático de honorários, controle de demandas e portal exclusivo para colaboradores.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#dashboard" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors w-full sm:w-auto">
              Explorar Funcionalidades
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 relative mx-auto max-w-5xl"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-20" />
          <div className="relative rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            {/* Fake Browser Header */}
            <div className="h-12 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="mx-auto bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-400 w-64 text-center flex items-center justify-center gap-2">
                <ShieldCheck className="w-3 h-3" />
                app.zine.com.br
              </div>
            </div>
            {/* Fake App Content */}
            <div className="flex h-[400px] bg-slate-50">
              {/* Sidebar */}
              <div className="w-48 bg-slate-900 text-slate-300 p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-white font-bold mb-6 px-2">
                  <div className="w-6 h-6 bg-white rounded flex items-center justify-center text-slate-900 text-xs">Z</div>
                  Zine
                </div>
                <div className="flex items-center gap-2 px-2 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium">
                  <PieChart className="w-4 h-4" /> Dashboard
                </div>
                <div className="flex items-center gap-2 px-2 py-2 hover:bg-white/5 rounded-lg text-sm transition-colors">
                  <Users className="w-4 h-4" /> Colaboradores
                </div>
              </div>
              {/* Main Content Area */}
              <div className="flex-1 p-6 flex flex-col gap-4">
                <div className="h-8 w-48 bg-slate-200 rounded-md animate-pulse" />
                <div className="flex gap-4">
                   <div className="h-24 flex-1 bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col justify-between">
                     <div className="h-4 w-24 bg-slate-100 rounded" />
                     <div className="h-8 w-32 bg-slate-200 rounded animate-pulse" />
                   </div>
                   <div className="h-24 flex-1 bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col justify-between">
                     <div className="h-4 w-24 bg-slate-100 rounded" />
                     <div className="h-8 w-32 bg-slate-200 rounded animate-pulse" />
                   </div>
                   <div className="h-24 flex-1 bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col justify-between">
                     <div className="h-4 w-24 bg-slate-100 rounded" />
                     <div className="h-8 w-32 bg-slate-200 rounded animate-pulse" />
                   </div>
                </div>
                <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex gap-4">
                   <div className="w-1/3 h-full bg-slate-50 rounded-lg flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full border-8 border-slate-200 border-t-emerald-400 border-r-emerald-400 animate-spin-slow" />
                   </div>
                   <div className="flex-1 flex flex-col gap-3 justify-center">
                     <div className="h-4 w-full bg-slate-100 rounded" />
                     <div className="h-4 w-5/6 bg-slate-100 rounded" />
                     <div className="h-4 w-4/6 bg-slate-100 rounded" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
