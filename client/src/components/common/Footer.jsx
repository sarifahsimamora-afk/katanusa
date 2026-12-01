import React from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Illustrations';

export default function Footer() {
  const { navigate } = useApp();
  const cols = [
    { title: 'Jelajahi', items: [['Kamus Digital', 'dictionary'], ['Kategori', 'categories'], ['Budaya & Aksara', 'culture'], ['Kuis Interaktif', 'quiz']] },
    { title: 'KataNusa', items: [['Tentang', 'about'], ['Koleksi Favorit', 'favorites'], ['Masuk Pengelola', 'admin']] }
  ];
  return (
    <footer className="relative bg-[#143D34] text-white mt-20 rounded-t-[2rem]">
      
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-6">
          <Logo light />
          <p className="text-sm text-secondary/80 max-w-md leading-relaxed mt-4">
            Media pembelajaran, pelestarian, dan kebanggaan bahasa daerah Indonesia. Versi pertama berfokus pada Bahasa Lampung (Dialek Api dan Nyo), dirancang modular untuk bahasa daerah lainnya.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="md:col-span-3">
            <h4 className="text-base font-bold text-white mb-3">{c.title}</h4>
            <ul className="space-y-2">
              {c.items.map(([label, tab]) => (
                <li key={tab}>
                  <button onClick={() => navigate(tab)} className="text-sm text-secondary/85 hover:text-white transition-colors">{label}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-secondary/70">
          <span>© {new Date().getFullYear()} KataNusa — Bahasa Daerah, Cerita Kita.</span>
          <span>Hanya kosakata berstatus terverifikasi yang ditampilkan di situs publik.</span>
        </div>
      </div>
    </footer>
  );
}
