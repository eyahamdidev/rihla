import { useState, type ReactNode } from 'react';
import { sound } from '../lib/sound';
import type { StampDef } from '../lib/progress';
import { StampView } from './Stamp';

/* ---------- Stage rail ---------- */

export interface StageDef {
  k: string;
  label: string;
}

export function StageRail({
  stages,
  current,
  done,
  onPick,
}: {
  stages: StageDef[];
  current: string;
  done: string[];
  onPick: (k: string) => void;
}) {
  return (
    <div className="stage-rail" role="tablist" aria-label="Étapes de la leçon">
      {stages.map((s, i) => {
        const isDone = done.includes(s.k);
        const on = current === s.k;
        return (
          <button
            key={s.k}
            role="tab"
            aria-selected={on}
            className={`sr${on ? ' on' : ''}${isDone ? ' done' : ''}`}
            disabled={!on && !isDone}
            onClick={() => {
              if (on) return;
              sound.page();
              onPick(s.k);
            }}
          >
            <span className="sr-n">{isDone && !on ? '✓' : i + 1}</span>
            <span>
              <small>Étape {i + 1}</small>
              {s.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Episode player ---------- */

export interface Scene {
  kicker?: string;
  title: string;
  ar?: boolean;
  body: ReactNode;
  aside?: ReactNode;
}

export function EpisodePlayer({
  scenes,
  onFinish,
  finishLabel,
}: {
  scenes: Scene[];
  onFinish: () => void;
  finishLabel?: string;
}) {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const go = (n: number) => {
    if (n < 0 || n >= scenes.length || n === i) return;
    setI(n);
    setSeen((prev) => new Set(prev).add(n));
    sound.page();
  };
  const sc = scenes[i];
  const last = i === scenes.length - 1;
  return (
    <section className="scene">
      <div className={`scene-grid${sc.aside ? '' : ' no-aside'}`}>
        <div key={i} className="rise">
          {sc.kicker && <div className="scene-kicker">{sc.kicker}</div>}
          <h2 className={sc.ar ? 'ar' : undefined} dir={sc.ar ? 'rtl' : undefined}>
            {sc.title}
          </h2>
          <div className="scene-body">{sc.body}</div>
        </div>
        {sc.aside && (
          <aside key={`a${i}`} className="rise">
            {sc.aside}
          </aside>
        )}
      </div>
      <div className="scene-nav">
        <button className="btn btn-ghost btn-sm" disabled={i === 0} onClick={() => go(i - 1)}>
          ← Précédent
        </button>
        <div className="stops">
          {scenes.map((_, n) => (
            <button
              key={n}
              aria-label={`Scène ${n + 1}`}
              className={n === i ? 'on' : seen.has(n) ? 'seen' : ''}
              onClick={() => go(n)}
            >
              <span />
            </button>
          ))}
          <span className="stops-count">
            {i + 1} / {scenes.length}
          </span>
        </div>
        {last ? (
          <button
            className="btn"
            onClick={() => {
              sound.ok();
              onFinish();
            }}
          >
            {finishLabel ?? "J'ai terminé l'épisode"} <span className="arrow">→</span>
          </button>
        ) : (
          <button className="btn" onClick={() => go(i + 1)}>
            Suivant <span className="arrow">→</span>
          </button>
        )}
      </div>
    </section>
  );
}

/* ---------- Recap ---------- */

export interface RecapItem {
  q: string;
  a: ReactNode;
  ar?: boolean;
}

export function Recap({ items, onDone }: { items: RecapItem[]; onDone: () => void }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) => {
    setOpen((prev) => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
    sound.tick();
  };
  const all = open.size === items.length;
  return (
    <div className="recap-wrap rise">
      <div className="scene-kicker">Rappel express · 2 minutes</div>
      <h2>Retrouve l'essentiel de mémoire.</h2>
      <p className="lede">Ouvre chaque question, puis vérifie ta réponse.</p>
      <div className="recap-list">
        {items.map((it, i) => {
          const isOpen = open.has(i);
          return (
            <div
              key={i}
              className={`recap-item${isOpen ? ' open' : ''}${it.ar ? ' ar' : ''}`}
              dir={it.ar ? 'rtl' : undefined}
            >
              <button className="recap-q" onClick={() => toggle(i)} aria-expanded={isOpen}>
                <span className="rq-t">
                  <span className="rq-n">{String(i + 1).padStart(2, '0')}</span>
                  <span>{it.q}</span>
                </span>
                <span className="rq-tog">+</span>
              </button>
              {isOpen && <div className="recap-a">{it.a}</div>}
            </div>
          );
        })}
      </div>
      <div className="recap-progress">
        <div className="recap-bar">
          <i style={{ width: `${(open.size / items.length) * 100}%` }} />
        </div>
        <span>
          {open.size} / {items.length} réponses vues
        </span>
      </div>
      <div className="scene-nav">
        <span style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>
          {all ? 'Tu as tout revu. Beau travail.' : 'Tu peux passer sans tout ouvrir.'}
        </span>
        <button
          className="btn"
          onClick={() => {
            sound.ok();
            onDone();
          }}
        >
          Question d'examen <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
}

/* ---------- Stamp award ---------- */

export function Award({
  stamp,
  subjectLabel,
  onClose,
  text,
}: {
  stamp: StampDef;
  subjectLabel: string;
  onClose: () => void;
  text?: string;
}) {
  return (
    <div className="award-scrim" role="dialog" aria-modal="true" aria-label="Cachet obtenu">
      <div className="award rise">
        <div className="aw-k">Cachet obtenu · {subjectLabel}</div>
        <h3>Épisode terminé.</h3>
        <StampView title={stamp.title} ar={stamp.ar} tone={stamp.tone} lg animate />
        <p>{text ?? "Tu as revu l'essentiel et répondu à une question d'examen. Le cachet est collé dans ton carnet de route."}</p>
        <button className="btn" onClick={onClose}>
          Continuer le voyage <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
}

/* ---------- Model answer block ---------- */

export function ModelAnswer({
  label,
  children,
  why,
}: {
  label: string;
  children: ReactNode;
  why?: ReactNode;
}) {
  return (
    <div className="model rise">
      <div className="mo-k">{label}</div>
      {children}
      {why && <div className="why">{why}</div>}
    </div>
  );
}
