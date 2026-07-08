import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
export const metadata: Metadata = { title: 'Alfajorcitos', description: 'Gestión de producción y pedidos de alfajores' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="es"><body><div className="shell"><header className="top"><div className="brand"><h1>Alfajorcitos</h1><p>Producción y pedidos para tu cocina</p></div><nav className="nav"><Link href="/">Producción</Link><Link href="/pedidos">Pedidos</Link></nav></header>{children}</div></body></html>; }
