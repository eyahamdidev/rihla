import { Link, useParams } from 'react-router-dom';
import { getSubject, type Subject } from '../data/subjects';
import { useLibrarian } from '../components/Librarian';
import { useProgress } from '../lib/progress';

export function MethodSheet({ subject, compact }: { subject: Subject; compact?: boolean }) {
  return (
    <div className="method-sheet">
      <div className="ms-head">
        <div>
          <div className="ms-k">Fiche méthode · {subject.name}</div>
          <h3>{subject.method.title}</h3>
        </div>
        <span className="stamp ms-stamp">
          <span>Validée en classe</span>
        </span>
      </div>
      <ol className="ms-steps">
        {subject.method.steps.map((st, i) => (
          <li key={i} dir={st.ar ? 'rtl' : undefined}>
            <span className="n">{i + 1}</span>
            <div>
              <b>{st.h}</b>
              {!compact && <span>{st.d}</span>}
            </div>
          </li>
        ))}
      </ol>
      {!compact && subject.method.note && <p className="ms-note">{subject.method.note}</p>}
    </div>
  );
}

export default function SubjectPage() {
  const { id } = useParams();
  const subject = getSubject(id);
  const { openLibrarian } = useLibrarian();
  const { stamps } = useProgress();

  if (!subject) {
    return (
      <div className="wrap" style={{ paddingTop: 60 }}>
        <div className="kicker">Matière introuvable</div>
        <h1 style={{ fontSize: 44, margin: '14px 0 20px' }}>Cette page n'existe pas.</h1>
        <Link className="btn" to="/">
          Retour à l'accueil <span className="arrow">→</span>
        </Link>
      </div>
    );
  }

  const lessonDone = stamps.includes(subject.id);

  return (
    <div className={`tone-${subject.tone} wrap`}>
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <span className="cur">{subject.name}</span>
      </nav>

      <header className="subj-head">
        <div>
          <div className="kicker">{subject.mediumLabel}</div>
          <div className="subj-title">
            <h1>{subject.name}</h1>
            {subject.nameAr && (
              <span className="ar-display" lang="ar" dir="rtl">
                {subject.nameAr}
              </span>
            )}
          </div>
          <p className="lede">{subject.tagline}</p>
          <div className="subj-meta">
            <span className="meta-pill">{subject.chapterCount} chapitres</span>
            <span className="meta-pill">Programme officiel</span>
            {subject.lesson && (
              <span className="meta-pill solid">{lessonDone ? 'Leçon d\u2019essai terminée' : 'Leçon d\u2019essai disponible'}</span>
            )}
          </div>
        </div>
        <MethodSheet subject={subject} />
      </header>

      <section className="route-sec">
        <div className="kicker">Le programme officiel</div>
        <h2>Le chemin, chapitre par chapitre.</h2>
        <p>{subject.programNote ?? 'Les chapitres suivent le manuel officiel de la 1ʳᵉ année secondaire.'}</p>

        {subject.units.map((unit, ui) => (
          <div className="unit" key={ui}>
            {(unit.title || unit.titleFr) && (
              <div className="unit-title">
                <span className="u-k">Partie {ui + 1}</span>
                <h3 className={unit.ar ? 'ar' : undefined} lang={unit.ar ? 'ar' : undefined} dir={unit.ar ? 'rtl' : undefined}>
                  {unit.titleFr ?? unit.title}
                </h3>
                
              </div>
            )}
            <ol className="route">
              {unit.chapters.map((ch) => {
                const isFlag = Boolean(ch.flagship && subject.lesson);
                return (
                  <li key={ch.n} className={isFlag ? 'is-flagship' : undefined}>
                    <span className="r-n">{String(ch.n).padStart(2, '0')}</span>
                    <div className="r-main">
                      {isFlag ? (
                        <Link className={`r-title${ch.ar ? ' ar' : ''}`} to={`/lecon/${subject.id}`} lang={ch.ar ? 'ar' : undefined} dir={ch.ar ? 'rtl' : undefined}>
                          {ch.title}
                        </Link>
                      ) : (
                        <Link
                          className={`r-title${ch.ar ? ' ar' : ''}`}
                          to={`/matiere/${subject.id}/chapitre/${ch.n}`}
                          lang={ch.ar ? 'ar' : undefined}
                          dir={ch.ar ? 'rtl' : undefined}
                        >
                          {ch.title}
                        </Link>
                      )}
                      {ch.blurb && (
                        <span className={`r-sub${ch.ar ? ' ar' : ''}`} lang={ch.ar ? 'ar' : undefined} dir={ch.ar ? 'rtl' : undefined}>
                          {ch.blurb}
                        </span>
                      )}
                    </div>
                    <div className="r-side">
                      {isFlag ? (
                        <Link className="btn btn-sm" to={`/lecon/${subject.id}`}>
                          {lessonDone ? 'Revoir la leçon' : "Ouvrir l'épisode"} <span className="arrow">→</span>
                        </Link>
                      ) : (
                        <Link className="r-go" to={`/matiere/${subject.id}/chapitre/${ch.n}`}>
                          Fiche <span className="arrow">→</span>
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}

        {subject.hasRag && (
          <div className="ask-box" style={{ maxWidth: '44em' }}>
            <div className="ab-k">Une question sur le cours ?</div>
            <div className="chips">
              {subject.suggested.slice(0, 3).map((q) => (
                <button
                  key={q}
                  className={`chip${subject.suggestedAr ? ' ar' : ''}`}
                  onClick={() => openLibrarian(subject.id, q)}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {subject.ragNote && <p className="mini-note" style={{ marginTop: 22 }}>{subject.ragNote}</p>}
      </section>
    </div>
  );
}
