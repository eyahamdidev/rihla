import { Link, useParams } from 'react-router-dom';
import { allChapters, getSubject } from '../data/subjects';
import { useLibrarian } from '../components/Librarian';
import { useProgress } from '../lib/progress';
import { MethodSheet } from './SubjectPage';

export default function ChapterPage() {
  const { id, n } = useParams();
  const subject = getSubject(id);
  const { openLibrarian } = useLibrarian();
  const { stamps } = useProgress();

  const chapter = subject ? allChapters(subject).find((c) => c.n === Number(n)) : undefined;

  if (!subject || !chapter) {
    return (
      <div className="wrap" style={{ paddingTop: 60 }}>
        <div className="kicker">Chapitre introuvable</div>
        <h1 style={{ fontSize: 44, margin: '14px 0 20px' }}>Ce chapitre n'existe pas.</h1>
        <Link className="btn" to="/">
          Retour à l'accueil <span className="arrow">→</span>
        </Link>
      </div>
    );
  }

  const lessonDone = stamps.includes(subject.id);
  const prev = allChapters(subject).find((c) => c.n === chapter.n - 1);
  const next = allChapters(subject).find((c) => c.n === chapter.n + 1);

  return (
    <div className={`tone-${subject.tone} wrap`}>
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <Link to={`/matiere/${subject.id}`}>{subject.name}</Link>
        <span className="sep">/</span>
        <span className="cur">Chapitre {chapter.n}</span>
      </nav>

      <header className="chapter-head">
        <div className="kicker">
          Chapitre {String(chapter.n).padStart(2, '0')} · {subject.name}
        </div>
        <h1 className={chapter.ar ? 'ar' : undefined} lang={chapter.ar ? 'ar' : undefined} dir={chapter.ar ? 'rtl' : undefined}>
          {chapter.title}
        </h1>
        {chapter.blurb && (
          <p className="lede" lang={chapter.ar ? 'ar' : undefined} dir={chapter.ar ? 'rtl' : undefined} style={chapter.ar ? { fontFamily: 'var(--font-ar)' } : undefined}>
            {chapter.blurb}
          </p>
        )}
      </header>

      <div className="chapter-grid">
        <div>
          <div className="prepa">
            <span className="stamp" style={{ ['--stamp-color' as string]: `var(--${subject.tone})`, ['--stamp-rot' as string]: '-5deg' }}>
              <span>Rihla</span>
              <b>Épisode disponible</b>
            </span>
            <h2>Chapitre actif</h2>
            <p>
              Ce chapitre est une leçon complète : épisode interactif, rappel, question d'examen corrigée, et Le Bibliothécaire.
            </p>
            <p>
              Commence par l'épisode ci-dessous. Le Bibliothécaire cite le passage exact et sa page.
            </p>

            {subject.hasRag ? (
              <div className="ask-box">
                <div className="ab-k">Demander au Bibliothécaire</div>
                <div className="chips">
                  {subject.suggested.map((q) => (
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
            ) : (
              <p className="mini-note" style={{ marginTop: 20 }}>
                {subject.ragNote ?? "Le Bibliothécaire n'a pas de manuel à citer pour cette matière."}
              </p>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 26 }}>
            <Link className="btn btn-soft btn-sm" to={`/matiere/${subject.id}`}>
              ← Tout le programme
            </Link>
            {prev && (
              <Link className="btn btn-soft btn-sm" to={`/matiere/${subject.id}/chapitre/${prev.n}`}>
                ← {prev.n}. {prev.title.slice(0, 34)}
                {prev.title.length > 34 ? '…' : ''}
              </Link>
            )}
            {next && (
              <Link className="btn btn-soft btn-sm" to={`/matiere/${subject.id}/chapitre/${next.n}`}>
                {next.n}. {next.title.slice(0, 34)}
                {next.title.length > 34 ? '…' : ''} →
              </Link>
            )}
            {subject.lesson && (
              <Link className="btn btn-sm" to={`/lecon/${subject.id}`}>
                {lessonDone ? 'Revoir la leçon d\u2019essai' : 'Essayer la leçon d\u2019essai'} <span className="arrow">→</span>
              </Link>
            )}
          </div>
        </div>

        <aside className="chapter-aside">
          <MethodSheet subject={subject} />
          <p className="mini-note">
            {subject.methodNote ?? 'La fiche méthode est là pour te dire ce que l\u2019examinateur attend, pas pour remplacer le cours.'}
          </p>
        </aside>
      </div>
    </div>
  );
}
