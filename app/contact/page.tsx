'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
  };

  return (
    // min-h-screen et pt-32 assurent l'espace pour la Navbar et le défilement
    <section className="min-h-screen pt-32 pb-20 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        
        <div className="grid md:grid-cols-2 gap-16 items-start">
          
          {/* Côté Gauche : Infos */}
          <div>
            <span className="text-blue-600 font-black text-sm uppercase tracking-[0.3em]">Contact</span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mt-4 mb-8 tracking-tight">
              Parlons de votre <span className="text-blue-600">projet</span>.
            </h1>
            <p className="text-lg text-slate-500 mb-10 leading-relaxed">
              Vous avez une idée ou un besoin spécifique ? Je suis disponible pour discuter de vos opportunités de développement.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">@</div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-black tracking-widest">Email</p>
                  <p className="font-bold text-slate-900">rabbinkasongo@exemple.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold">in</div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-black tracking-widest">LinkedIn</p>
                  <p className="font-bold text-slate-900">Rabbi Kasongo</p>
                </div>
              </div>
            </div>
          </div>

          {/* Côté Droit : Le Formulaire */}
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
            {status === 'success' ? (
              <div className="py-20 text-center">
                <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Message envoyé !</h3>
                <p className="text-slate-500">Je vous répondrai dans les plus brefs délais.</p>
                <button onClick={() => setStatus('idle')} className="mt-8 text-blue-600 font-bold hover:underline">Renvoyer un message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Nom complet</label>
                    <input type="text" required className="w-full bg-slate-50 border-none rounded-xl p-4 text-slate-900 focus:ring-2 focus:ring-blue-600 transition-all outline-none" placeholder="Ex: Jean Dupont" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Email professionnel</label>
                    <input type="email" required className="w-full bg-slate-50 border-none rounded-xl p-4 text-slate-900 focus:ring-2 focus:ring-blue-600 transition-all outline-none" placeholder="jean@entreprise.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Message</label>
                    <textarea required className="w-full bg-slate-50 border-none rounded-xl p-4 text-slate-900 h-40 focus:ring-2 focus:ring-blue-600 transition-all outline-none resize-none" placeholder="Décrivez votre projet en quelques mots..."></textarea>
                  </div>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-sm uppercase tracking-[0.2em] hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-95">
                  Envoyer la demande
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
