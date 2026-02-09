export default function AboutPage() {
  return (
    <section className="pt-32 pb-20 px-6 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* En-tête avec ligne décorative */}
        <div className="mb-16">
          <span className="text-blue-600 font-black text-sm uppercase tracking-[0.3em]">Mon Parcours</span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mt-4 mb-6 tracking-tight">
            Passionné par le <span className="text-blue-600">Code</span> et le <span className="text-blue-600">Design</span>.
          </h1>
          <div className="h-1.5 w-20 bg-blue-600 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Colonne de gauche : Texte principal */}
          <div className="md:col-span-2 space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
            <p>
              Bonjour ! Je suis <span className="text-slate-900 font-bold">Rabbi Kasongo</span>, un développeur Fullstack basé sur l'écosystème moderne du Web. Mon approche consiste à fusionner la rigueur technique avec une esthétique soignée.
            </p>
            <p>
              Depuis mes débuts, je me spécialise dans la création d'applications robustes avec <span className="text-blue-600 font-bold">Next.js</span> et <span className="text-blue-600 font-bold">TypeScript</span>. J'aime relever des défis complexes et transformer des idées en produits numériques concrets.
            </p>
            
            <div className="pt-8">
               <h3 className="text-2xl font-black text-slate-900 mb-4">Ma Philosophie</h3>
               <p className="bg-slate-50 border-l-4 border-blue-600 p-6 italic text-slate-700 rounded-r-xl shadow-sm">
                 "Le bon code est celui qui ne se voit pas, mais qui offre une expérience utilisateur fluide et mémorable."
               </p>
            </div>
          </div>

          {/* Colonne de droite : Compétences (Badges) */}
          <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 shadow-sm h-fit">
            <h3 className="text-xl font-black text-slate-900 mb-6">Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Git",].map((skill) => (
                <span key={skill} className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-600 border border-slate-200 shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
            
            <div className="mt-10 pt-6 border-t border-slate-200">
                <p className="text-sm font-black text-slate-900 uppercase mb-2">Expérience</p>
                <p className="text-sm text-slate-500 font-medium">+2 ans de développement passionné</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
