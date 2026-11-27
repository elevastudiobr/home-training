
'use client';

import { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  CheckCircle2,
  Timer,
  ArrowRight,
} from 'lucide-react';
import { Exercise } from '@/types';

const fmt = (n: number) =>
  `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;

export function TrainingRunner({ exercise }: { exercise: Exercise }) {
  const [phase, setPhase] = useState<
    'ready' | 'exercise' | 'rest' | 'done'
  >('ready');

  const [seconds, setSeconds] = useState(exercise.exerciseSeconds);
  const [set, setSet] = useState(1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSeconds((v) => {
        if (v > 1) return v - 1;

        setRunning(false);

        if (phase === 'exercise') {
          setPhase('rest');
          return exercise.restSeconds;
        }

        setPhase('ready');
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, phase, exercise]);

  const start = () => {
    if (phase === 'ready') {
      setPhase('exercise');
      setSeconds(exercise.exerciseSeconds);
    }

    setRunning(true);
  };

  const next = () => {
    if (set >= exercise.sets) {
      setPhase('done');
      setRunning(false);
      return;
    }

    setSet((s) => s + 1);
    setSeconds(exercise.exerciseSeconds);
    setPhase('exercise');
    setRunning(true);
  };

  const reset = () => {
    setPhase('ready');
    setSeconds(exercise.exerciseSeconds);
    setSet(1);
    setRunning(false);
  };

  const pct =
    phase === 'exercise'
      ? 100 - (seconds / exercise.exerciseSeconds) * 100
      : phase === 'rest'
        ? 100 - (seconds / exercise.restSeconds) * 100
        : phase === 'done'
          ? 100
          : 0;

  return (
    <section className="runner">
      <div className="runner-head">
        <div>
          <span className="eyebrow">
            <i /> CRONÔMETRO DO EXERCÍCIO
          </span>

          <h2>
            {phase === 'done'
              ? 'Série completa'
              : phase === 'rest'
                ? 'Hora de recuperar'
                : phase === 'ready'
                  ? 'Prepare-se'
                  : 'Mantenha o ritmo'}
          </h2>
        </div>

        <span className="runner-counter">
          {String(set).padStart(2, '0')}{' '}
          <small>
            / {String(exercise.sets).padStart(2, '0')} SÉRIES
          </small>
        </span>
      </div>

      <div className="runner-progress">
        <span style={{ width: `${pct}%` }} />
      </div>

      {phase === 'done' ? (
        <div className="runner-complete">
          <div className="complete-icon">
            <CheckCircle2 size={36} />
          </div>

          <h2>
            Bom trabalho.
            <br />
            <em>Você fez acontecer.</em>
          </h2>

          <p>
            Você concluiu todas as séries de {exercise.name}. Respeite sua
            recuperação antes de voltar a treinar.
          </p>

          <div className="runner-actions">
            <button className="button-primary" onClick={reset}>
              Treinar novamente <RotateCcw size={16} />
            </button>

            <a className="button-ghost" href="/exercicios">
              Escolher outro exercício
            </a>
          </div>
        </div>
      ) : (
        <div className="runner-main">
          <div className="runner-current">
            <span className="runner-label">ETAPA ATUAL</span>

            <h3>
              {phase === 'rest'
                ? 'Descanso'
                : phase === 'ready'
                  ? 'Pronto para começar?'
                  : 'Execução'}
            </h3>

            <p>
              {phase === 'rest'
                ? 'Recupere a respiração e prepare-se para a próxima série. Quando o tempo terminar, você decide quando continuar.'
                : phase === 'ready'
                  ? 'Quando estiver preparado, inicie o cronômetro.'
                  : `Execute o movimento com controle durante ${exercise.exerciseSeconds} segundos.`}
            </p>

            <div className="runner-instruction">
              <b>Resumo</b>

              <ol>
                <li>{exercise.sets} séries no total</li>
                <li>
                  {exercise.exerciseSeconds} segundos de execução por série
                </li>
                <li>
                  {exercise.restSeconds} segundos de descanso entre séries
                </li>
              </ol>
            </div>
          </div>

          <div className={`runner-timer ${phase === 'rest' ? 'resting' : ''}`}>
            <span>
              <Timer size={15} />{' '}
              {phase === 'rest'
                ? 'TEMPO DE DESCANSO'
                : 'TEMPO DE EXECUÇÃO'}
            </span>

            <strong>{fmt(seconds)}</strong>

            <small>
              {running
                ? 'Cronômetro em andamento'
                : phase === 'ready'
                  ? 'Inicie quando estiver preparado'
                  : phase === 'rest'
                    ? 'Aguarde o fim do descanso'
                    : 'Cronômetro pausado'}
            </small>

            <div className="timer-actions">
              {phase === 'ready' ? (
                <button className="button-primary" onClick={start}>
                  <Play size={17} /> Iniciar série
                </button>
              ) : (
                <>
                  <button
                    className="button-primary"
                    onClick={() => setRunning((v) => !v)}
                  >
                    {running ? <Pause size={17} /> : <Play size={17} />}
                    {running ? 'Pausar' : 'Continuar'}
                  </button>

                  <button
                    className="icon-button"
                    onClick={() => {
                      setSeconds(
                        phase === 'rest'
                          ? exercise.restSeconds
                          : exercise.exerciseSeconds
                      );
                      setRunning(false);
                    }}
                    aria-label="Reiniciar etapa"
                  >
                    <RotateCcw size={17} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {phase === 'ready' && set > 1 && (
        <div className="runner-foot">
          <span>Descanso concluído. Comece quando estiver pronto.</span>

          <button className="button-primary" onClick={start}>
            Iniciar série {set} <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
