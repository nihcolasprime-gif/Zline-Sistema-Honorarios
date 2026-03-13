import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-slate-900 font-bold text-xl leading-none">Z</span>
          </div>
          <span className="font-semibold text-xl tracking-tight text-white">Zine</span>
        </div>
        <p className="text-slate-400 text-sm max-w-md mb-8">
          Apresentação interativa do sistema de gestão para escritórios de advocacia. Construído com React, Tailwind CSS e Framer Motion.
        </p>
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>© {new Date().getFullYear()} Zline. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
