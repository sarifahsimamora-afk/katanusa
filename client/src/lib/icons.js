import {
  Handshake, Users, Hash, Utensils, Clock, Zap, Sparkles, Bird, Trees, Activity,
  GraduationCap, Compass, Landmark, Bookmark
} from 'lucide-react';

// Nama ikon yang disimpan di tabel categories -> komponen ikon.
export const CATEGORY_ICONS = {
  Handshake, Users, Hash, Utensils, Clock, Zap, Sparkles, Bird, Trees, Activity, GraduationCap, Compass, Landmark, Bookmark
};
export const getCategoryIcon = (name) => CATEGORY_ICONS[name] || Bookmark;
