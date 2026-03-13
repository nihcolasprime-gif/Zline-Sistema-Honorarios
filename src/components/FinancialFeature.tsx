import { motion } from 'motion/react';
import { FileText, Calculator, RefreshCw, FileSignature, TrendingUp, TrendingDown } from 'lucide-react';

export function FinancialFeature() {
  return (
    <section id="financeiro" className="py-24 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-3">
              3. Módulo Financeiro
            </h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Núcleo Operacional de Gestão
            </h3>
            <p className="text-lg text-slate-600">
              O coração financeiro do escritório, dividido em 5 abas principais para controle total de liquidez, contratos, rateios e simulações.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Aba Resumo */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-4">Resumo e Relatórios</h4>
            <p className="text-slate-600 mb-6">
              Exibe a <strong className="text-slate-900">Liquidez Consolidada</strong> e quadros comparativos (Previsto vs. Realizado).
            </p>
            <div className="bg-white p-4 rounded-xl border border-slate-200 text-sm text-slate-600">
              <span className="font-semibold text-slate-900 block mb-2">Geração de Relatório:</span>
              Injeta dinamicamente HTML/CSS em nova janela, compilando lançamentos do mês em tabela pronta para PDF ou impressão.
            </div>
          </motion.div>

          {/* Aba Contratos */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <FileSignature className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-4">Contratos (Processos)</h4>
            <p className="text-slate-600 mb-6">
              Gestão de processos com Número, Cliente, Valor Total, Status e estrutura de Distribuição (%).
            </p>
            <div className="bg-white p-4 rounded-xl border border-slate-200 text-sm text-slate-600">
              <span className="font-semibold text-slate-900 block mb-2">Cálculo da Cota:</span>
              O sistema calcula a cota retida pelo escritório subtraindo do total (100%) o imposto e a soma dos percentuais dos colaboradores.
            </div>
          </motion.div>

          {/* Simulador */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
              <Calculator className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-4">Simulador</h4>
            <p className="text-slate-600 mb-6">
              Ferramenta de cálculo pré-fechamento para estimar o "Lucro do Escritório" final.
            </p>
            <div className="bg-white p-4 rounded-xl border border-slate-200 text-sm text-slate-600">
              <span className="font-semibold text-slate-900 block mb-2">Como funciona:</span>
              Insira valor bruto, imposto estimado e colaboradores. A interface deduz valores e divide o lucro pelo número de parcelas.
            </div>
          </motion.div>
        </div>

        {/* Rateio Automático Highlight */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-slate-900 rounded-3xl p-8 lg:p-12 overflow-hidden relative shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-sm font-medium mb-6">
                <RefreshCw className="w-4 h-4" />
                <span>Automação Core</span>
              </div>
              <h4 className="text-3xl font-bold text-white mb-6">
                Gatilho de Distribuição Automática
              </h4>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                A regra de negócio central do sistema. Ao salvar uma nova receita vinculada a um contrato, o sistema executa uma série de ações em segundo plano.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-300">
                  <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <span className="text-emerald-400 text-xs font-bold">1</span>
                  </div>
                  <span>Cria a transação de <strong>receita principal</strong>.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <div className="mt-1 w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                    <span className="text-amber-400 text-xs font-bold">2</span>
                  </div>
                  <span>Calcula o desconto do imposto e cria uma despesa <strong>"Governo (Impostos)"</strong>.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <div className="mt-1 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                    <span className="text-blue-400 text-xs font-bold">3</span>
                  </div>
                  <span>Itera sobre os colaboradores e cria lançamentos individuais de <strong>"distribuição"</strong> com o valor exato do percentual de cada um.</span>
                </li>
              </ul>
            </div>
            
            <div className="lg:w-1/2 w-full">
              {/* Visual representation of the trigger */}
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 font-mono text-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <TrendingUp className="w-5 h-5" />
                    <span>Nova Receita: R$ 100.000</span>
                  </div>
                  <span className="text-slate-500">Contrato #1024</span>
                </div>
                
                <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-slate-700">
                  <div className="relative pl-10">
                    <div className="absolute left-2 top-1.5 w-2.5 h-2.5 rounded-full bg-amber-400 ring-4 ring-slate-800" />
                    <div className="flex justify-between text-slate-300">
                      <span>Imposto (15%)</span>
                      <span className="text-amber-400">- R$ 15.000</span>
                    </div>
                  </div>
                  
                  <div className="relative pl-10">
                    <div className="absolute left-2 top-1.5 w-2.5 h-2.5 rounded-full bg-blue-400 ring-4 ring-slate-800" />
                    <div className="flex justify-between text-slate-300">
                      <span>Colaborador A (10%)</span>
                      <span className="text-blue-400">- R$ 10.000</span>
                    </div>
                  </div>
                  
                  <div className="relative pl-10">
                    <div className="absolute left-2 top-1.5 w-2.5 h-2.5 rounded-full bg-blue-400 ring-4 ring-slate-800" />
                    <div className="flex justify-between text-slate-300">
                      <span>Colaborador B (5%)</span>
                      <span className="text-blue-400">- R$ 5.000</span>
                    </div>
                  </div>
                  
                  <div className="relative pl-10 pt-4 mt-4 border-t border-slate-700">
                    <div className="absolute left-2 top-5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-slate-800" />
                    <div className="flex justify-between text-white font-bold">
                      <span>Cota do Escritório (70%)</span>
                      <span className="text-emerald-400">R$ 70.000</span>
                    </div>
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
