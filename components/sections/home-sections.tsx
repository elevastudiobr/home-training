import Link from 'next/link';
import { ArrowUpRight, Activity, Footprints, Gauge, Target, Dumbbell, CircleDot, Zap, MoveHorizontal, ScanEye, Waypoints } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { categories, exercises } from '@/lib/data/exercises';

const icons = [Gauge, Dumbbell, MoveHorizontal, Activity, CircleDot, Footprints, Target, ArrowUpRight, ScanEye, Waypoints];
const categoryImages = categories.map((category, index) => ({
  ...category,
  image: `/images/exercises/exercise-${String(index * 5 + 1).padStart(2, '0')}.webp`,
}));
const featured = [exercises[0], exercises[12], exercises[32]];

export function HomeSections() {
  return <>
    <section className="intro-strip" id="como-funciona">
      <div className="intro-label">01 <span> / COMEÇAR</span></div>
      <div className="intro-main">
        <h2>O campo pode ser<br/><span>onde você estiver.</span></h2>
        <p>Escolha uma habilidade, encontre um exercício e siga as orientações no seu ritmo. Sem cadastro, sem rotina complicada. Só você, a bola e vontade de evoluir.</p>
      </div>
      <Link href="/exercicios" className="round-link" aria-label="Explorar exercícios"><ArrowUpRight/></Link>
    </section>

    <section className="category-section">
      <div className="section-topline">
        <SectionHeading eyebrow="ENCONTRE SEU FOCO" title="O que você quer\nmelhorar hoje?" description="Escolha uma habilidade e encontre exercícios que combinam com o seu momento."/>
        <Link href="/exercicios" className="text-link">Ver biblioteca completa <ArrowUpRight size={16}/></Link>
      </div>
      <div className="category-grid photo-category-grid">
        {categoryImages.map((category, index) => {
          const Icon = icons[index];
          return <Link href={`/exercicios?categoria=${encodeURIComponent(category.name)}`} className="category-tile photo-category-tile" key={category.name} style={{ backgroundImage: `linear-gradient(180deg, rgba(5,10,7,.08) 0%, rgba(5,10,7,.45) 45%, rgba(5,10,7,.96) 100%), url(${category.image})` }}>
            <span className="category-icon"><Icon size={20}/></span>
            <span className="category-count">{String(category.count).padStart(2, '0')} EXERCÍCIOS</span>
            <span className="category-copy"><h3>{category.name}</h3><p>{category.detail}</p></span>
            <ArrowUpRight className="category-arrow" size={18}/>
          </Link>;
        })}
      </div>
    </section>

    <section className="featured-section">
      <div className="section-topline">
        <SectionHeading eyebrow="PARA COMEÇAR" title="Treinos que cabem\nna sua rotina." description="Alguns exercícios para sair do lugar e começar a trabalhar seu jogo."/>
        <Link href="/exercicios" className="text-link">Explorar todos <ArrowUpRight size={16}/></Link>
      </div>
      <div className="training-grid">
        {featured.map((exercise, index) => <Link href={`/exercicios/${exercise.slug}`} className={`training-card training-photo-card training-card-${index + 1}`} key={exercise.id} style={{ backgroundImage: `linear-gradient(180deg, rgba(4,9,6,.02) 0%, rgba(4,9,6,.28) 35%, rgba(4,9,6,.96) 100%), url(${exercise.image})` }}>
          <div className="training-card-top"><span>0{index + 1} / {exercise.category.toUpperCase()}</span><ArrowUpRight size={18}/></div>
          <div className="training-card-bottom"><span>{exercise.level.toUpperCase()}</span><h3>{exercise.name}</h3><p>{exercise.description}</p><small>{exercise.sets} séries <i/> {exercise.exerciseSeconds}s de execução</small></div>
        </Link>)}
      </div>
    </section>

    <section className="closing-cta">
      <span className="eyebrow"><i/> SEU PRÓXIMO TREINO COMEÇA AGORA</span>
      <h2>Não espere pelo<br/>momento perfeito.<br/><em>Comece hoje.</em></h2>
      <Link href="/exercicios" className="button-dark">Escolher exercício <ArrowUpRight size={17}/></Link>
      <span className="closing-mark">HOME TRAINING / TREINE NO SEU RITMO</span>
    </section>
  </>;
}
