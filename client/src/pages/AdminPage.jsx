import React from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import LoginPage from './LoginPage';
import AdminLayout from '../components/admin/AdminLayout';
import { DashboardView, ReportsView, SettingsView } from '../components/admin/views';
import { WordsSection, CategoriesSection, LanguagesSection, DialectsSection, ArticlesSection, UsersSection } from '../components/admin/sections';
import { Spinner } from '../components/ui/ui';

const VIEWS = {
  dashboard: DashboardView, kosakata: WordsSection, kategori: CategoriesSection, bahasa: LanguagesSection,
  dialek: DialectsSection, artikel: ArticlesSection, pengguna: UsersSection, laporan: ReportsView, pengaturan: SettingsView
};

export default function AdminPage() {
  const { route } = useApp();
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <Spinner className="py-40" label="Memeriksa sesi…" />;
  if (!isAuthenticated) return <LoginPage />;
  const section = VIEWS[route.section] ? route.section : 'dashboard';
  const View = VIEWS[section];
  return <AdminLayout section={section}><View key={section} /></AdminLayout>;
}
