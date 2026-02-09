import Image from 'next/image';

const projects = [
  { 
    id: 1, 
    title: "Voyage Horizon", 
    category: "Agence de Voyages",
    tech: ["Next.js", "Tailwind", "Mapbox"], 
    desc: "Une expérience immersive pour la réservation de séjours de luxe avec cartes interactives.",
    img: "/agence.jpg" 
  },
  { 
    id: 2, 
    title: "Luxe & Co", 
    category: "Boutique en Ligne",
    tech: ["TypeScript", "Stripe", "Prisma"], 
    desc: "E-commerce haut de gamme intégrant une gestion de panier fluide et des paiements sécurisés.",
    img: "/e-commerce.jpg" 
  },
  { 
    id: 3, 
    title: "CinéStream", 
    category: "Streaming Vidéo",
    tech: ["React", "API TMDB", "Framer"], 
    desc: "Catalogue dynamique de films utilisant l'IA pour les recommandations personnalisées.",
    img: "/film.webp" 
  },
];

export default function ProjectsPage() {
  return (
    <section className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header de section */}
        <div className="text-center mb-20">
          <span className="text-blue-600 font-black text-sm uppercase tracking-[0.3em]">Portfolio</span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mt-4 mb-6 tracking-tight">
            Mes Réalisations
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-8"></div>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Des solutions numériques sur mesure, conçues avec les technologies les plus performantes du marché.
          </p>
        </div>

        {/* Grille de projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((p) => (
            <div key={p.id} className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-200/40 transition-all duration-500 hover:-translate-y-3">
              
              {/* Image avec Overlay */}
              <div className="relative h-72 w-full overflow-hidden">
                <Image 
                  src={p.img} 
                  alt={p.title} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <button className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    Explorer le projet
                  </button>
                </div>
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-blue-700 uppercase tracking-widest shadow-lg">
                  {p.category}
                </div>
              </div>

              {/* Contenu de la carte */}
              <div className="p-8">
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {p.title}
                </h3>
                <p className="text-slate-500 mb-8 text-sm leading-relaxed font-medium">
                    {p.desc}
                </p>
                
                {/* Tags de Tech */}
                <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-50">
                    {p.tech.map((t) => (
                        <span key={t} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                            {t}
                        </span>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
