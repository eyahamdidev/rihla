import { useState, useEffect } from 'react';
import { Award, EpisodePlayer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';
import { runTurtle, sameDrawing } from '../lib/turtle';

/* ---------- Target drawings (segments) for the défi ---------- */

const TARGETS: Record<string, { name: string; segs: { x1: number; y1: number; x2: number; y2: number }[]; hint: string }> = {
  square: {
    name: 'carré',
    segs: [
      { x1: 0, y1: 0, x2: 50, y2: 0 },
      { x1: 50, y1: 0, x2: 50, y2: 50 },
      { x1: 50, y1: 50, x2: 0, y2: 50 },
      { x1: 0, y1: 50, x2: 0, y2: 0 },
    ],
    hint: 'Avance, tourne à droite de 90°, 4 fois.',
  },
  triangle: {
    name: 'triangle',
    segs: [
      { x1: 0, y1: 50, x2: 50, y2: 0 },
      { x1: 50, y1: 0, x2: 100, y2: 50 },
      { x1: 100, y1: 50, x2: 0, y2: 50 },
    ],
    hint: 'Avance, tourne à droite de 120°, 3 fois.',
  },
  star: {
    name: 'étoile',
    segs: [
      { x1: 50, y1: 0, x2: 100, y2: 57 },
      { x1: 100, y1: 57, x2: 75, y2: 140 },
      { x1: 75, y1: 140, x2: 25, y2: 140 },
      { x1: 25, y1: 140, x2: 0, y2: 57 },
      { x1: 0, y1: 57, x2: 50, y2: 0 },
    ],
    hint: 'Avance, tourne à droite de 144°, 5 fois.',
  },
  hexagon: {
    name: 'hexagone',
    segs: [
      { x1: 0, y1: 50, x2: 50, y2: 0 },
      { x1: 50, y1: 0, x2: 100, y2: 50 },
      { x1: 100, y1: 50, x2: 150, y2: 50 },
      { x1: 150, y1: 50, x2: 200, y2: 0 },
      { x1: 200, y1: 50, x2: 250, y2: 50 },
      { x1: 250, y1: 50, x2: 300, y2: 0 },
    ],
    hint: 'Avance, tourne à droite de 60°, 6 fois.',
  },
};

/* ---------- 4 episodes ---------- */

const EPISODES = [
  {
    id: 'ep1',
    kicker: 'Épisode · 1',
    title: 'Mission 1 : la coiffe part',
    body: (
      <div>
        <p className="rl">
          La tortue part du centre. Écris <b>avance 50</b> pour commencer.
        </p>
        <TurtleCanvasSimple target="square" onDone={() => sound.ok()} />
        <div className="hint">{TARGETS.square.hint}</div>
      </div>
    ),
  },
  {
    id: 'ep2',
    kicker: 'Épisode · 2',
    title: 'Mission 2 : le triangle caché',
    body: (
      <div>
        <p className="rl">
          Dessine un triangle équilatéral. La tortue tourne à droite de 120° à chaque coin.
        </p>
        <TurtleCanvasSimple target="triangle" onDone={() => sound.ok()} />
        <div className="hint">{TARGETS.triangle.hint}</div>
      </div>
    ),
  },
  {
    id: 'ep3',
    kicker: 'Épisode · 3',
    title: 'Mission 3 : l\'étoile de Sidi Bou',
    body: (
      <div>
        <p className="rl">
          La tortue dessine une étoile à cinq branches.
        </p>
        <TurtleCanvasSimple target="star" onDone={() => sound.ok()} />
        <div className="hint">{TARGETS.star.hint}</div>
      </div>
    ),
  },
  {
    id: 'ep4',
    kicker: 'Épisode · 4',
    title: 'Mission 4 : le hexagone défi',
    body: (
      <div>
        <p className="rl">
          Dernier défi : la tortue doit dessiner un hexagone régulier.
        </p>
        <TurtleCanvasSimple target="hexagon" onDone={() => sound.ok()} />
        <div className="hint">{TARGETS.hexagon.hint}</div>
      </div>
    ),
  },
];

export default function ItLesson() {
  const [stage, setStage] = useState<'episodes' | 'recap' | 'exam'>('episodes');
  const [done, setDone] = useState<string[]>([]);
  const [award, setAward] = useState(false);

  const visit = (k: 'recap' | 'exam') => {
    setDone((d) => (d.includes('episode') ? d : [...d, 'episode']));
    setStage(k);
    sound.page();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finish = () => {
    setDone(['episode', 'recap', 'exam']);
    awardStamp('it');
    setAward(true);
  };

  const scenes: Scene[] = [
    {
      kicker: 'Épisode · 1',
      title: 'La tortue de Sidi Bou — Mission 1',
      body: (
        <div>
          <p className="rl">
            Bienvenue dans la leçon d'informatique. La tortue reçoit des commandes et dessine ce que
            ton code lui demande. Dans chaque mission, tu dois lui donner les commandes juste pour
            obtenir le dessin demandé.
          </p>
          <p className="rl">
            Mission 1 : la tortue doit dessiner un carré. Commence par <b>avance 50</b>, puis <b>droite 90°</b>,
            recommence 4 fois. Clique ci-dessous pour tester ton programme.
          </p>
          <div>
            <button className="btn btn-sm" onClick={() => sound.tick()}>
              Tester programme : <code>repete 4 [avance 50 droite 90]</code>
            </button>
          </div>
          <TurtleCanvasSimple target="square" onDone={() => sound.ok()} />
        </div>
      ),
      aside: (
        <div className="aside-card">
          <div className="ac-k">Commandes de base</div>
          <ul>
            <li><b>avance n</b> : la tortue avance de n cases.</li>
            <li><b>droite d</b> : la tortue tourne à droite de d degrés.</li>
            <li><b>repete n [ ... ]</b> : exécute les commandes à l'intérieur n fois.</li>
          </ul>
        </div>
      ),
    },
    {
      kicker: 'Épisode · 2',
      title: 'Mission 2 : triangle',
      body: (
        <div>
          <p className="rl">
            Mission 2 : la tortue doit dessiner un triangle équilatéral. Tu dois tourner à droite
            de 120° à chaque coin. Clique pour tester.
          </p>
          <div>
            <button className="btn btn-sm" onClick={() => sound.tick()}>
              Tester programme : <code>repete 3 [avance 50 droite 120]</code>
            </button>
          </div>
          <TurtleCanvasSimple target="triangle" onDone={() => sound.ok()} />
        </div>
      ),
      aside: (
        <div className="aside-card">
          <div className="ac-k">Astuce</div>
          <p>
            Un triangle équilatéral a 3 coins. Pour le dessiner, la tortue avance et tourne à droite
            de 120° à chaque fois. <code>repete 3 [avance 50 droite 120]</code>.
          </p>
        </div>
      ),
    },
    {
      kicker: 'Épisode · 3',
      title: 'Mission 3 : étoile',
      body: (
        <div>
          <p className="rl">
            Mission 3 : la tortue doit dessiner une étoile à 5 branches. Chaque angle extérieur est de
            144°.
          </p>
          <div>
            <button className="btn btn-sm" onClick={() => sound.tick()}>
              Tester programme : <code>repete 5 [avance 50 droite 144]</code>
            </button>
          </div>
          <TurtleCanvasSimple target="star" onDone={() => sound.ok()} />
        </div>
      ),
      aside: (
        <div className="aside-card">
          <div className="ac-k">Astuce</div>
          <p>
            Pour une étoile à 5 branches, tourne à droite de 144° à chaque point. <code>repete 5
            [avance 50 droite 144]</code>.
          </p>
        </div>
      ),
    },
    {
      kicker: 'Épisode · 4',
      title: 'Mission 4 : hexagone',
      body: (
        <div>
          <p className="rl">
            Mission 4 (défi) : la tortue doit dessiner un hexagone régulier. Chaque angle extérieur
            est de 60°.
          </p>
          <div>
            <button className="btn btn-sm" onClick={() => sound.tick()}>
              Tester programme : <code>repete 6 [avance 50 droite 60]</code>
            </button>
          </div>
          <TurtleCanvasSimple target="hexagon" onDone={() => sound.ok()} />
        </div>
      ),
      aside: (
        <div className="aside-card">
          <div className="ac-k">Défi relevé ?</div>
          <p>
            L'hexagone a 6 côtés. Pour le dessiner, la tortue avance et tourne à droite de 60° à
            chaque coin. <code>repete 6 [avance 50 droite 60]</code>.
          </p>
        </div>
      ),
    },
  ];

  const recap: RecapItem[] = [
    {
      q: 'Quelle commande fait avancer la tortue ?',
      a: <b>avance n</b>,
    },
    {
      q: 'Que fait <code>droite 90</code> ?',
      a: <b>Tourne à droite de 90 degrés</b>,
    },
    {
      q: 'Comment répète-t-on une séquence ?',
      a: <b><code>repete 3 [avance 50 droite 120]</code></b>,
    },
  ];

  const stages = [
    { k: 'episodes', label: 'Missions' },
    { k: 'recap', label: 'Rappel express' },
    { k: 'exam', label: 'Question d\'examen' },
  ];

  return (
    <>
      <StageRail
        stages={stages}
        current={stage}
        done={done}
        onPick={(k) => {
          if (k === 'episodes') setStage('episodes');
          else visit(k as 'recap' | 'exam');
        }}
      />
      {stage === 'episodes' && (
        <EpisodePlayer scenes={scenes as any} onFinish={() => visit('recap')} />
      )}
      {stage === 'recap' && <Recap items={recap} onDone={() => visit('exam')} />}
      {stage === 'exam' && (
        <ExamTurtle onFinish={finish} />
      )}
      {award && (
        <Award
          stamp={STAMPS.find((s) => s.id === 'it')!}
          subjectLabel="Informatique"
          onClose={() => {
            setAward(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          text="Quatre missions et un défi : tu as complété tous les niveaux turtle. Ton cachet « La tortue » est collé dans le carnet de route."
        />
      )}
    </>
  );
}

/* ---------- Simple turtle canvas ---------- */

function TurtleCanvasSimple({
  target,
  onDone,
}: {
  target: string;
  onDone: (done: boolean) => void;
}) {
  const [segments, setSegments] = useState<
    { x1: number; y1: number; x2: number; y2: number }[]
  >([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const code =
      target === 'square'
        ? 'repete 4 [avance 50 droite 90]'
        : target === 'triangle'
          ? 'repete 3 [avance 50 droite 120]'
          : target === 'star'
            ? 'repete 5 [avance 50 droite 144]'
            : 'repete 6 [avance 50 droite 60]';
    const result = runTurtle(code);
    if (result.error) {
      setError(result.error);
    } else {
      setSegments(result.segments);
      if (sameDrawing(result.segments, TARGETS[target].segs)) {
        sound.stamp();
        setSuccess(true);
        onDone(true);
      } else {
        setError('Ce n\'est pas tout à fait le dessin visé.');
        onDone(false);
      }
    }
  }, [target, onDone]);

  return (
    <div className="turtle-canvas" aria-live="polite" role="img">
      <svg viewBox="0 0 300 300" fill="none">
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="0" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L6,3 z" fill="#211c16" />
          </marker>
        </defs>
        <g transform="translate(150, 150)">
          <polygon points="0,-3 3,3 -3,3" fill="#211c16" />
          <line x1="0" y1="-3" x2="0" y2="-12" stroke="#211c16" strokeWidth="1.5" />
          <line x1="0" y1="3" x2="0" y2="12" stroke="#211c16" strokeWidth="1.5" />
        </g>
        {segments.map((s, i) => (
          <line
            key={i}
            x1={s.x1}
            y1={s.y1}
            x2={s.x2}
            y2={s.y2}
            stroke="var(--indigo)"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        ))}
        {error && (
          <text x={10} y={20} fill="#7e2f1b" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            Erreur : {error}
          </text>
        )}
        {success && (
          <text x={10} y={20} fill="#5b6a39" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            ✓ Dessin réussi
          </text>
        )}
      </svg>
    </div>
  );
}

/* ---------- Exam turtle component ---------- */

function ExamTurtle({ onFinish }: { onFinish: () => void }) {
  const [v, setV] = useState<string>('');

  const ok = (): boolean => {
    const t = v.trim().toLowerCase().replace(/\s/g, '');
    return (
      t === 'repete4[avance50droite90]' ||
      t === 'repete3[avance50droite120]' ||
      t === 'repete5[avance50droite144]' ||
      t === 'repete6[avance50droite60]'
    );
  };

  return (
    <div className="exam rise">
      <div className="exam-paper">
        <div className="exam-head">
          <div>
            <div className="eh-k">Épreuve · Informatique</div>
            <h3>Turtle graphics</h3>
          </div>
          <div className="eh-meta">
            Question d'examen<br />Durée conseillée : 10 min
          </div>
        </div>
        <p className="exam-text">
          Écris le programme turtle qui fait dessiner un hexagone régulier à la tortue.
        </p>

        <ol className="exam-qs">
          <li>
            <div className="q-text">
              Quel programme fait dessiner un hexagone régulier ?
            </div>
            <div className="q-row">
              <textarea
                className="input mono"
                rows={3}
                placeholder="exemple : repete 6 [avance 50 droite 60]"
                aria-label="Programme hexagone"
                value={v}
                onChange={(e) => setV(e.target.value)}
              ></textarea>
              <button className="btn btn-sm" onClick={() => sound.tick()}>
                Tester
              </button>
            </div>
          </li>
        </ol>

        <div className="exam-actions">
          <button
            className="btn"
            onClick={() => {
              if (ok()) {
                sound.ok();
              } else {
                sound.err();
              }
              onFinish();
            }}
          >
            Vérifier
          </button>
          <button
            className="btn btn-soft"
            onClick={() => {
              sound.page();
              onFinish();
            }}
          >
            Terminer la leçon
          </button>
        </div>
      </div>
    </div>
  );
}