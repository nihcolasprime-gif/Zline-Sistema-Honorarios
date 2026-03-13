/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Hero } from './components/Hero';
import { Architecture } from './components/Architecture';
import { DashboardFeature } from './components/DashboardFeature';
import { FinancialFeature } from './components/FinancialFeature';
import { CollaboratorPortal } from './components/CollaboratorPortal';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl leading-none">Z</span>
            </div>
            <span className="font-semibold text-xl tracking-tight text-slate-900">Zine</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#architecture" className="hover:text-slate-900 transition-colors">Arquitetura</a>
            <a href="#dashboard" className="hover:text-slate-900 transition-colors">Dashboard</a>
            <a href="#financeiro" className="hover:text-slate-900 transition-colors">Financeiro</a>
            <a href="#portal" className="hover:text-slate-900 transition-colors">Portal</a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Hero />
        <Architecture />
        <DashboardFeature />
        <FinancialFeature />
        <CollaboratorPortal />
      </main>

      <Footer />
    </div>
  );
}

