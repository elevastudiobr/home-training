import { Level } from '@/types';
export function LevelPill({level}:{level:Level}){return <span className={`level-pill level-${level.toLowerCase().replace('á','a').replace('í','i')}`}>{level}</span>}
