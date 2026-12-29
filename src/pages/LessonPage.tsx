import { Link, Navigate, useParams } from 'react-router-dom';
import { getSubject } from '../data/subjects';
import { STAMPS, useProgress } from '../lib/progress';
import { StampView } from '../components/Stamp';
import MathsLesson from '../lessons/MathsLesson';
import SvtLesson from '../lessons/SvtLesson';
import ItLesson from '../lessons/ItLesson';
import HistoireLesson from '../lessons/HistoireLesson';
import PhysiqueLesson from '../lessons/PhysiqueLesson';
import ChimieLesson from '../lessons/ChimieLesson';
import AnglaisLesson from '../lessons/AnglaisLesson';
import FrancaisLesson from '../lessons/FrancaisLesson';
import ArabeLesson from '../lessons/ArabeLesson';
import GéographieLesson from '../lessons/GéographieLesson';
import CiviqueLesson from '../lessons/CiviqueLesson';
import type { ReactNode } from 'react';

const LESSONS: Record<string, () => ReactNode> = {
  maths: () => <MathsLesson />,
  svt: () => <SvtLesson />,
  it: () => <ItLesson />,
  histoire: () => <HistoireLesson />,
  physique: () => <PhysiqueLesson />,
  chimie: () => <ChimieLesson />,
  anglais: () => <AnglaisLesson />,
  francais: () => <FrancaisLesson />,
  arabe: () => <ArabeLesson />,
  géographie: () => <GéographieLesson />,
  civique: () => <CiviqueLesson />,
};

export default function LessonPage() {
  const { id } = useParams();
  const subject = getSubject(id);
  const { stamps } = useProgress();

  if (!subject || !subject.lesson || !id || !LESSONS[id]) {
    return <Navigate to="/" replace />;
  }

  const lesson = subject.lesson;
  const st = STAMPS.find((x) => x.id === subject.id);
  const done = stamps.includes(subject.id);

  return (
    <div className={`lesson tone-${subject.tone} wrap`}>
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <Link to={`/matiere/${subject.id}`}>{subject.name}</Link>
        <span className="sep">/</span>
        <span className="cur">Leçon d'essai</span>
      </nav>

      <header className="lesson-top">
        <div>
          <div className="kicker">
            Leçon d'essai · {subject.name}
            {subject.nameAr ? ` · ${subject.nameAr}` : ''}
          </div>
          <h1
            className={lesson.ar ? 'ar' : undefined}
            lang={lesson.ar ? 'ar' : undefined}
            dir={lesson.ar ? 'rtl' : undefined}
          >
            {lesson.title}
          </h1>
        </div>
        <div className="lt-meta">
          <span className="lt-sub">{lesson.minutes} min · Épisode, rappel, examen</span>
          {done && st && <StampView title={st.title} ar={st.ar} tone={st.tone} rot={5} small="Cachet obtenu" />}
        </div>
      </header>

      {LESSONS[id]()}
    </div>
  );
}
