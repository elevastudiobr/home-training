import type { Metadata } from 'next'; import './globals.css'; import { SiteShell } from '@/components/layout/site-shell';
export const metadata: Metadata = { title: { default: 'HOME TRAINING — Treine em casa. Evolua em campo.', template: '%s | HOME TRAINING' }, description: 'Uma biblioteca gratuita de exercícios para desenvolver seu futebol em casa, no seu ritmo e no seu nível.' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><SiteShell>{children}</SiteShell></body></html>}
