import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
        <span className="text-xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Rabbi Kasongo
        </span>
        <div className="flex space-x-6 items-center text-sm font-semibold text-slate-600">
          <Link href="/" className="hover:text-blue-600 transition-colors">Accueil</Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">Profil</Link>
          <Link href="/projects" className="hover:text-blue-600 transition-colors">Projets</Link>
          <Link href="/contact" className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-all shadow-md">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
