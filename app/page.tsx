import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-slate-50">
      <div className="relative group mb-10">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25"></div>
        <div className="relative w-40 h-40 overflow-hidden rounded-full border-4 border-white shadow-2xl">
          <Image src="/duc_photo.jpg" alt="Rabbi Kasongo" fill className="object-cover" priority />
        </div>
      </div>

      <div className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-6">
          Je conçois des <span className="text-blue-600">expériences</span> d'exception.
        </h1>
        <p className="text-lg md:text-xl text-slate-500 mb-10">
          Moi c'est <span className="font-bold text-slate-800">Rabbi Kasongo</span>. Développeur Fullstack spécialisé dans l'écosystème Next.js.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/projects" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:shadow-xl transition-all">
            Voir mes projets
          </Link>
        </div>
      </div>
    </section>
  );
}
