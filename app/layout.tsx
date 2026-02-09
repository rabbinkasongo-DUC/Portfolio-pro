'use client'; // Obligatoire pour utiliser useEffect et useRouter

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import './globals.css';
import Navbar from '@/components/Navbar';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Si l'utilisateur actualise une page autre que l'accueil, on le redirige
    if (pathname !== '/') {
      router.replace('/');
    }
  }, []); // [] assure que cela ne s'exécute qu'une seule fois au chargement (refresh)

  return (
    <html lang="fr">
      <body className="antialiased bg-slate-50 text-slate-900">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
