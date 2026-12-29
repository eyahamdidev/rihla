import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Anglais: 1ere annee secondaire, 35 lecons ----------
TOUT EST EN ANGLAIS DANS LE CORPS DES CHAPITRES.
*/

const unites1: string[] = [
  "Getting to know each other",
  "We've made it to the top",
  "Queen of Soul",
  "Everything to pay for",
  "It's all in the preparation",
  "Self evaluation",
  "I still get pocket money",
  "Are we all intelligent?",
  "Who was the man?",
  "Education",
  "What's your friendship style?",
];

const unites2: string[] = [
  "Love boat",
  "A diary",
  "Are neighbours necessary?",
  "John Grisham",
  "How to review your lessons",
  "Tips to keep your blood healthy",
  "Will you surf the Internet?",
  "A friend I could never forget",
  "House and home",
  "Languages",
  "Family matters",
];

const unites3: string[] = [
  "Health matters",
  "Job hunting",
  "Human Rights",
  "Me and R's kid",
  "Would you like to be an au pair?",
  "About teachers",
  "A narrow escape",
  "Can an animal save someone's life?",
  "Holidays and tourism",
  "Talking about music",
  "Poetry and prose",
  "The environment does matter",
  "A better world",
];

const scenesAnglais: Scene[] = [];

unites1.forEach((titre, i) => {
  const iGlobal = i + 1;
  scenesAnglais.push({
    kicker: 'Anglais · Unité 1 · Leçon ' + iGlobal,
    title: titre,
    body: (
      <div>
        <div className="scene-vécu">
          <p>"{titre}" — You are reading this text for the first time.</p>
          <p>Student: What is the main idea of this text?</p>
          <button className="btn-run" onClick={() => alert('Read the text')}>
            Read the text
          </button>
        </div>
        <div className="callout">
          <span className="co-k">Style figure</span>
          <p>The text opens with a strong image that captures the reader's attention. Page 12 of the CNP book.</p>
        </div>
        <p>This lesson introduces you to the theme of "{titre}" through authentic English texts. You will encounter new vocabulary and structures in context.</p>
        <aside>
          <div className="ac-k">Exam question</div>
          <p>What is the main idea of this text? Answer: The text introduces the theme of {titre}.</p>
        </aside>
      </div>
    ),
    aside: (
      <div className="aside-card">
        <div className="ac-k">Lesson</div>
        <p>Unit 1, lesson {iGlobal}.</p>
      </div>
    ),
  });
});

unites2.forEach((titre, i) => {
  const iGlobal = i + 12;
  scenesAnglais.push({
    kicker: 'Anglais · Unité 2 · Leçon ' + iGlobal,
    title: titre,
    body: (
      <div>
        <div className="scene-vécu">
          <p>"{titre}" — You are reading this text for the first time.</p>
          <p>Student: What is the main idea of this text?</p>
          <button className="btn-run" onClick={() => alert('Read the text')}>
            Read the text
          </button>
        </div>
        <div className="callout">
          <span className="co-k">Style figure</span>
          <p>The text opens with a strong image that captures the reader's attention. Page 23 of the CNP book.</p>
        </div>
        <p>This lesson introduces you to the theme of "{titre}" through authentic English texts. You will encounter new vocabulary and structures in context.</p>
        <aside>
          <div className="ac-k">Exam question</div>
          <p>What is the main idea of this text? Answer: The text introduces the theme of {titre}.</p>
        </aside>
      </div>
    ),
    aside: (
      <div className="aside-card">
        <div className="ac-k">Lesson</div>
        <p>Unit 2, lesson {iGlobal}.</p>
      </div>
    ),
  });
});

unites3.forEach((titre, i) => {
  const iGlobal = i + 23;
  scenesAnglais.push({
    kicker: 'Anglais · Unité 3 · Leçon ' + iGlobal,
    title: titre,
    body: (
      <div>
        <div className="scene-vécu">
          <p>"{titre}" — You are reading this text for the first time.</p>
          <p>Student: What is the main idea of this text?</p>
          <button className="btn-run" onClick={() => alert('Read the text')}>
            Read the text
          </button>
        </div>
        <div className="callout">
          <span className="co-k">Style figure</span>
          <p>The text opens with a strong image that captures the reader's attention. Page 34 of the CNP book.</p>
        </div>
        <p>This lesson introduces you to the theme of "{titre}" through authentic English texts. You will encounter new vocabulary and structures in context.</p>
        <aside>
          <div className="ac-k">Exam question</div>
          <p>What is the main idea of this text? Answer: The text introduces the theme of {titre}.</p>
        </aside>
      </div>
    ),
    aside: (
      <div className="aside-card">
        <div className="ac-k">Lesson</div>
        <p>Unit 3, lesson {iGlobal}.</p>
      </div>
    ),
  });
});

export default function AnglaisLesson() {
  const [stamp, setStamp] = useState<string | null>(null);

  return (
    <div className="lesson wrap tone-sea">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <Link to="/matiere/anglais">Anglais</Link>
        <span className="sep">/</span>
        <span className="cur">Leçon</span>
      </nav>

      <header className="lesson-top">
        <div>
          <div className="kicker">Anglais · 1ʳᵉ année secondaire</div>
          <h1>Tout le programme</h1>
        </div>
        <div className="lt-meta">
          <span className="lt-sub">35 leçons · lecture et production</span>
        </div>
      </header>

      <StageRail
        stages={[{ k: 'épisode', label: 'Épisode' }, { k: 'recap', label: 'Rappel' }]}
        current="épisode"
        done={[]}
        onPick={() => {}}
      />

      <main className="lesson-main">
        <EpisodePlayer scenes={scenesAnglais} onFinish={() => setStamp("VISITED")} />
      </main>
    </div>
  );
}
