import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, ChevronLeft, ChevronRight, TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const donutData = [
  { name: 'Receitas', value: 45000, color: '#10b981' }, // emerald-500
  { name: 'Despesas', value: 15000, color: '#f59e0b' }, // amber-500
  { name: 'Comissões', value: 12000, color: '#3b82f6' }, // blue-500
];

const performanceData = [
  { name: 'João Silva', honorarios: 8500 },
  { name: 'Maria Costa', honorarios: 6200 },
  { name: 'Ana Souza', honorarios: 4100 },
];

const upcomingReceipts = [
  { id: 1, client: 'Empresa Alpha LTDA', value: 15000, date: '15/10/2023' },
  { id: 2, client: 'Roberto Almeida', value: 4500, date: '18/10/2023' },
  { id: 3, client: 'Construtora Beta', value: 22000, date: '20/10/2023' },
];

export function DashboardFeature() {
  const [isPrivacyMode, setIsPrivacyMode] = useState(false);

  const formatCurrency = (value: number) => {
    if (isPrivacyMode) return 'R$ •••••';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <section id="dashboard" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-3">
            2. Módulo Dashboard
          </h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-6">
            Visão Geral do Fluxo de Caixa
          </h3>
          <p className="text-lg text-slate-600">
            O centro de inteligência financeira do escritório, consumindo dados das tabelas de colaboradores e transações.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Explanations */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
            >
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                Seletor de Período
              </h4>
              <p className="text-sm text-slate-600">
                Ao alterar o mês, todos os indicadores e gráficos recalcularão instantaneamente os dados filtrando apenas as transações daquele período específico.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
            >
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <EyeOff className="w-5 h-5 text-emerald-600" />
                Modo Privacidade
              </h4>
              <p className="text-sm text-slate-600 mb-4">
                Aplica um filtro CSS de desfoque e bloqueia cliques em componentes que exibem valores monetários, permitindo exibição pública sem vazar dados.
              </p>
              <button 
                onClick={() => setIsPrivacyMode(!isPrivacyMode)}
                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg font-medium transition-colors ${
                  isPrivacyMode 
                    ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                }`}
              >
                {isPrivacyMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                {isPrivacyMode ? 'Desativar Privacidade' : 'Ativar Privacidade'}
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
            >
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                Próximos Recebimentos
              </h4>
              <p className="text-sm text-slate-600 mb-4">
                Lista que filtra transações do tipo "receita" pendentes, exibindo os próximos valores a entrar em caixa.
              </p>
              <div className="space-y-3">
                {upcomingReceipts.map(receipt => (
                  <div key={receipt.id} className="flex items-center justify-between text-sm p-2 bg-slate-50 rounded border border-slate-100">
                    <div>
                      <p className="font-medium text-slate-900">{receipt.client}</p>
                      <p className="text-xs text-slate-500">{receipt.date}</p>
                    </div>
                    <span className={`font-semibold text-emerald-600 ${isPrivacyMode ? 'blur-sm select-none pointer-events-none' : ''}`}>
                      {formatCurrency(receipt.value)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Mockup */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden h-full flex flex-col"
            >
              {/* Mockup Header */}
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <button className="p-1 hover:bg-slate-200 rounded text-slate-500"><ChevronLeft className="w-5 h-5" /></button>
                  <span className="font-semibold text-slate-900">Outubro 2023</span>
                  <button className="p-1 hover:bg-slate-200 rounded text-slate-500"><ChevronRight className="w-5 h-5" /></button>
                </div>
                <button 
                  onClick={() => setIsPrivacyMode(!isPrivacyMode)}
                  className="p-2 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
                  title="Alternar Privacidade"
                >
                  {isPrivacyMode ? <EyeOff className="w-5 h-5 text-emerald-600" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Mockup Content */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                {/* Net Result & Donut */}
                <div className="flex flex-col gap-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <h5 className="text-sm font-medium text-slate-500 mb-1">Resultado Líquido</h5>
                    <div className={`text-3xl font-bold text-emerald-600 ${isPrivacyMode ? 'blur-md select-none pointer-events-none transition-all duration-300' : 'transition-all duration-300'}`}>
                      {formatCurrency(18000)}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Receitas - (Despesas + Comissões)</p>
                  </div>

                  <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col items-center justify-center min-h-[200px]">
                    <h5 className="text-sm font-medium text-slate-700 mb-4 self-start">Proporção do Mês</h5>
                    <div className="w-full h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={donutData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {donutData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value: number) => isPrivacyMode ? 'R$ •••••' : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 text-xs mt-2">
                      {donutData.map(d => (
                        <div key={d.name} className="flex items-center gap-1">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                          <span className="text-slate-600">{d.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Balances & Performance */}
                <div className="flex flex-col gap-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <h5 className="text-sm font-medium text-slate-700 mb-3">Saldos por Conta</h5>
                    <div className="space-y-2">
                      {['Banco do Brasil', 'Asaas', 'Nubank', 'Sicoob', 'Dinheiro'].map((conta, i) => (
                        <div key={conta} className="flex justify-between items-center text-sm">
                          <span className="text-slate-600 flex items-center gap-2">
                            <DollarSign className="w-3 h-3 text-slate-400" />
                            {conta}
                          </span>
                          <span className={`font-medium text-slate-900 ${isPrivacyMode ? 'blur-sm select-none pointer-events-none transition-all duration-300' : 'transition-all duration-300'}`}>
                            {formatCurrency(10000 - (i * 1500))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col min-h-[200px]">
                    <h5 className="text-sm font-medium text-slate-700 mb-4">Performance Mensal</h5>
                    <div className="w-full flex-1">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={performanceData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} width={80} />
                          <Tooltip formatter={(value: number) => isPrivacyMode ? 'R$ •••••' : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)} cursor={{fill: 'transparent'}} />
                          <Bar dataKey="honorarios" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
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
