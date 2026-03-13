import { motion } from 'motion/react';
import { LayoutDashboard, Wallet, Users, Briefcase, FileText, LogOut } from 'lucide-react';

const modules = [
  { icon: LayoutDashboard, title: 'Overview (Dashboard)', desc: 'Tela inicial de indicadores financeiros.' },
  { icon: Wallet, title: 'Financeiro', desc: 'Gestão de receitas, despesas e contratos.' },
  { icon: Users, title: 'Clientes', desc: 'Cadastro da base de clientes.' },
  { icon: Briefcase, title: 'Demandas', desc: 'Gestão de tarefas e fluxos do escritório.' },
  { icon: Users, title: 'Equipe', desc: 'Gestão dos associados e profissionais.' },
  { icon: FileText, title: 'Relatórios', desc: 'Extração de dados consolidados.' },
];

export function Architecture() {
  return (
    <section id="architecture" className="py-24 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-3">
                1. Arquitetura e Estrutura Global
              </h2>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">
                Single Page Application (SPA) Segura e Modular
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                O sistema foi construído utilizando React. A gestão de rotas protege o acesso aos módulos principais por meio de um componente de <code className="bg-slate-100 text-slate-800 px-2 py-1 rounded text-sm font-mono">ProtectedRoute</code>, garantindo que apenas usuários autenticados via contexto de autorização acessem o painel.
              </p>
              
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mt-8">
                <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5 text-emerald-600" />
                  Menu de Navegação Lateral (Sidebar)
                </h4>
                <p className="text-slate-600 mb-6 text-sm">
                  A barra lateral é o controlador principal da navegação e contém atalhos para os módulos essenciais:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {modules.map((mod, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 bg-white p-1.5 rounded-lg border border-slate-200 shadow-sm">
                        <mod.icon className="w-4 h-4 text-slate-700" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{mod.title}</p>
                        <p className="text-xs text-slate-500">{mod.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Rodapé: Exibição do e-mail logado</span>
                  <button className="flex items-center gap-1.5 text-red-600 font-medium hover:text-red-700 transition-colors">
                    <LogOut className="w-4 h-4" /> Sair
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl bg-slate-900 p-8 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 font-mono text-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                
                <div className="text-emerald-400 mb-2">{'// Estrutura de Rotas Protegidas'}</div>
                <div className="text-slate-300">
                  <span className="text-purple-400">const</span> <span className="text-blue-400">AppRoutes</span> = () {'=>'} {'{'}
                  <br />
                  &nbsp;&nbsp;<span className="text-purple-400">return</span> (
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-emerald-300">AuthProvider</span>{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-emerald-300">Routes</span>{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-emerald-300">Route</span> path=<span className="text-amber-300">"/login"</span> element={'={<Login />}'} /{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-emerald-300">Route</span> element={'={<ProtectedRoute />'} {'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-emerald-300">Route</span> path=<span className="text-amber-300">"/"</span> element={'={<Dashboard />}'} /{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-emerald-300">Route</span> path=<span className="text-amber-300">"/financeiro"</span> element={'={<Financeiro />}'} /{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-emerald-300">Route</span> path=<span className="text-amber-300">"/equipe"</span> element={'={<Equipe />}'} /{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'</'}<span className="text-emerald-300">Route</span>{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'</'}<span className="text-emerald-300">Routes</span>{'>'}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;{'</'}<span className="text-emerald-300">AuthProvider</span>{'>'}
                  <br />
                  &nbsp;&nbsp;);
                  <br />
                  {'}'};
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
