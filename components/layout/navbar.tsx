'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
export function Navbar(){const path=usePathname();const [open,setOpen]=useState(false);const links=[['Início','/'],['Exercícios','/exercicios']];return <header className="site-header"><div className="nav-shell"><Link href="/" className="brand" aria-label="Home Training - início"><Image src="/images/brand/logo-home-training.png" alt="Home Training" width={190} height={44} priority className="brand-image" /></Link><nav className="desktop-nav">{links.map(([label,href])=><Link key={href} href={href} className={path===href?'active':''}>{label}</Link>)}</nav><div className="nav-actions"><Link href="/exercicios" className="nav-cta">Encontrar exercícios <ArrowUpRight size={16}/></Link><button className="mobile-toggle" aria-label={open?'Fechar menu':'Abrir menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></div>{open&&<nav className="mobile-nav">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/exercicios" className="mobile-nav-cta" onClick={()=>setOpen(false)}>Encontrar exercícios</Link></nav>}</header>}
