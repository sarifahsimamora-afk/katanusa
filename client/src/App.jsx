import React from 'react';
import { useApp } from './context/AppContext';
import { useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Toasts from './components/common/Toast';

import HomePage from './pages/HomePage';
import DictionaryPage from './pages/DictionaryPage';
import WordDetailPage from './pages/WordDetailPage';
import CategoriesPage from './pages/CategoriesPage';
import QuizPage from './pages/QuizPage';
import CulturePage from './pages/CulturePage';
import FavoritesPage from './pages/FavoritesPage';
import AboutPage from './pages/AboutPage';
import AdminPage from './pages/AdminPage';

const PAGES = {
  home: HomePage, dictionary: DictionaryPage, word: WordDetailPage, categories: CategoriesPage,
  quiz: QuizPage, culture: CulturePage, favorites: FavoritesPage, about: AboutPage
};

export default function App() {
  const { activeTab } = useApp();
  useAuth(); // memastikan sesi diverifikasi sejak awal

  // Halaman admin/login memakai tata letak sendiri (tanpa navbar & footer publik)
  if (activeTab === 'admin') {
    return (<><AdminPage /><Toasts /></>);
  }
  const Page = PAGES[activeTab] || HomePage;
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <a href="#konten" onClick={(e) => { e.preventDefault(); document.getElementById('konten')?.focus(); }} className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:top-2 focus:left-2 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">Lewati ke konten</a>
      <Navbar />
      <main id="konten" tabIndex={-1} className="flex-1 focus:outline-none"><Page /></main>
      <Footer />
      <Toasts />
    </div>
  );
}
