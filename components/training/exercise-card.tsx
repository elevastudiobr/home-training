import Link from 'next/link';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { Exercise } from '@/types';
import { LevelPill } from '@/components/ui/level-pill';

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return <article className="exercise-card">
    <Link href={`/exercicios/${exercise.slug}`} className="exercise-visual" style={exercise.image ? { backgroundImage: `linear-gradient(180deg, rgba(4,9,6,.02) 20%, rgba(4,9,6,.72) 100%), url(${exercise.image})` } : undefined} aria-label={`Ver ${exercise.name}`}>
      <span className="visual-index">{exercise.category}</span>
      <span className="visual-arrow"><ArrowUpRight size={18}/></span>
    </Link>
    <div className="exercise-card-body">
      <div className="card-meta"><LevelPill level={exercise.level}/><span><Clock3 size={13}/>{exercise.sets} séries</span></div>
      <Link href={`/exercicios/${exercise.slug}`}><h3>{exercise.name}</h3></Link>
      <p>{exercise.description}</p>
      <div className="exercise-card-foot"><Link href={`/exercicios/${exercise.slug}`}>Ver exercício <ArrowUpRight size={15}/></Link><span className="exercise-time">{exercise.exerciseSeconds}s + {exercise.restSeconds}s descanso</span></div>
    </div>
  </article>;
}
