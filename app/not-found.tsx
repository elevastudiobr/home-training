import Link from 'next/link'; import { ArrowLeft } from 'lucide-react';
export default function NotFound(){return <div className="not-found"><span className="eyebrow"><i/> 404 / FORA DE JOGO</span><h1>Esse caminho<br/><em>não existe.</em></h1><p>Mas ainda dá tempo de encontrar seu próximo treino.</p><Link href="/" className="button-primary"><ArrowLeft size={16}/> Voltar ao início</Link></div>}
