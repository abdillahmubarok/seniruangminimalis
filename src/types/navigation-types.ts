// src/types/navigation-types.ts

import { type Route } from 'next';

/**
 * Kumpulan rute aplikasi yang didefinisikan dengan tipe kuat
 */
export const routes = {
  home: '/' as Route<'/'>,
  about: '/tentang-kami' as Route<'/tentang-kami'>,
  services: '/layanan' as Route<'/layanan'>,
  portfolio: '/portfolio' as Route<'/portfolio'>,
  contact: '/kontak' as Route<'/kontak'>
} as const;

/**
 * Tipe untuk rute internal aplikasi
 */
export type AppRoute = 
  | Route<'/'>
  | Route<'/tentang-kami'>
  | Route<'/layanan'>
  | Route<'/portfolio'>
  | Route<'/kontak'>;

/**
 * Interface untuk item navigasi
 */
export interface NavItem {
  name: string;
  path: AppRoute;
}