import { motion } from 'motion/react';
import { Lock, User, CheckCircle, Clock, AlertCircle, FileText, Check } from 'lucide-react';
import { useState } from 'react';

const tasks = [
  { id: 1, title: 'Revisão de Contrato', desc: 'Cliente: Empresa Alpha', date: 'Hoje', priority: 'alta', done: false },
  { id: 2, title: 'Reunião de Alinhamento', desc: 'Pauta: Processo Trabalhista', date: 'Amanhã', priority: 'média', done: true },
  { id: 3, title: 'Elaboração de Peça', desc: 'Ação Indenizatória', date: '20/10', priority: 'baixa', done: false },
];

export function CollaboratorPortal() {
  const [localTasks, setLocalTasks] = useState(tasks);

  const toggleTask = (id: number) => {
    setLocalTasks(localTasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <section id="portal" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2 w-full order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
            >
              {/* Portal Header */}
              <div className="bg-slate-900 text-white p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-xl font-bold">
                      JS
                    </div>
                    <div>
                      <h4 className="font-bold text-lg leading-tight">João Silva</h4>
                      <p className="text-emerald-400 text-sm">OAB/SP 123456</p>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Sessão Isolada
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="text-slate-400 text-xs mb-1">Previsão de Honorários</p>
                    <p className="text-2xl font-bold text-white">R$ 8.500</p>
                    <p className="text-emerald-400 text-xs mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Pendentes
                    </p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="text-slate-400 text-xs mb-1">Valores Recebidos</p>
                    <p className="text-2xl font-bold text-white">R$ 12.400</p>
                    <p className="text-emerald-400 text-xs mt-1 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Pagos
                    </p>
                  </div>
                </div>
              </div>

              {/* Portal Content */}
              <div className="p-6">
                <h5 className="font-bold text-slate-900 mb-4">Minhas Demandas</h5>
                <div className="space-y-3 mb-8">
                  {localTasks.map(task => (
                    <div 
                      key={task.id} 
                      className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                        task.done ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-200 shadow-sm'
                      }`}
                    >
                      <button 
                        onClick={() => toggleTask(task.id)}
                        className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                          task.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 hover:border-emerald-500'
                        }`}
                      >
                        {task.done && <Check className="w-3 h-3" />}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className={`font-medium text-sm ${task.done ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                            {task.title}
                          </p>
                          {task.priority === 'alta' && !task.done && (
                            <span className="w-2 h-2 rounded-full bg-red-500" title="Prioridade Alta" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{task.desc}</p>
                        <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Prazo: {task.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <h5 className="font-bold text-slate-900 mb-4">Extrato Financeiro</h5>
                <div className="space-y-0 relative before:absolute before:inset-y-0 before:left-4 before:w-px before:bg-slate-200">
                  <div className="relative pl-10 py-3">
                    <div className="absolute left-3 top-4 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white" />
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-sm text-slate-900">Processo #1024</p>
                        <p className="text-xs text-slate-500">10/10/2023</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm text-emerald-600">R$ 4.200</p>
                        <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[10px] font-medium mt-1">Pago</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative pl-10 py-3">
                    <div className="absolute left-3 top-4 w-2.5 h-2.5 rounded-full bg-amber-500 ring-4 ring-white" />
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-sm text-slate-900">Processo #1025</p>
                        <p className="text-xs text-slate-500">15/10/2023</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm text-amber-600">R$ 8.500</p>
                        <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-[10px] font-medium mt-1">Pendente</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-3">
                4. Portal do Colaborador
              </h2>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">
                Interface Pública e Protegida
              </h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Um ambiente isolado do painel administrativo, onde cada colaborador acessa exclusivamente seus próprios dados, tarefas e honorários.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Autenticação Isolada</h4>
                    <p className="text-slate-600 text-sm mt-1">
                      Login via e-mail cadastrado. A sessão é armazenada no <code className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-xs font-mono">sessionStorage</code>, garantindo isolamento total dos dados administrativos.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Resumo de Honorários</h4>
                    <p className="text-slate-600 text-sm mt-1">
                      Consulta e soma transações de "distribuição" atreladas ao usuário, separando valores pendentes (previsão) e valores já recebidos.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <AlertCircle className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Gestão de Demandas</h4>
                    <p className="text-slate-600 text-sm mt-1">
                      Lista tarefas atribuídas ao usuário. Demandas prioritárias recebem marcação visual. A conclusão atualiza o banco de dados em tempo real com a data/hora.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
