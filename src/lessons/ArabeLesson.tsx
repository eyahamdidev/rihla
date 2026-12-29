import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Arabe: 1ère année secondaire, 4 unités ----------

Titres exacts du manuel CNP :
1. حكايات و مغامرات
2. بين الهزل والجد
3. القصيدة القصيرة
4. leaves linguistiques

Chaque chapitre suit le modèle :
1. Scène vécue : récitation/lecture, l'élève répond en arabe, le poète/auteur répond.
2. Tableau blanc : explication grammaticale du livre avec citations de page.
3. Question d'examen avec correction.

AUCUN texte français dans le corps des chapitres arabes.
Tout l'arabe est en écriture RTL. Les polices Alexandria et Aref Ruqaa sont installées.
*/

// Unité 1 : Histoires et aventures - مناجاة زينب
const chapitre1: Scene = {
  kicker: 'Arabe · Chapitre 1',
  title: 'حكايات و مغامرات',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      {/* Scène vécue : récitation du poème */}
      <div className="scene-vécu">
        <p>وصف poète: "المغامرون recountuent leur vie dans la danger en cherchant la bénéfice."</p>
        <p>L'élève écoute et identifie les images poétiques.</p>
        <button className="btn-run" onClick={() => alert('استماع poema')}>
          Écouter le poème
        </button>
      </div>
      {/* Whiteboard explanation with page citation */}
      <div className="callout">
        <span className="co-k">Explication grammaticale</span>
        <p>Le texte décrit les aventures dans l'Arab ancien. Le vocabulaire évoque le voyage, le désert, le courage. Page 23 du manuel CNP.</p>
      </div>
      <p>تُحَكَى القصص فِي تَقَلُّبِ الأَحْوَالِ، وَتَتَكَلَّفُ فِيهَا الأَصْلَاحُ وَالتَّصَوُّرُ. وَفِي هَذِهِ القِصَّةِ، يَتَغَيَّرُ الحالُ مِنْ قُصُورٍ إِلَى بَصَرٍ، وَتَتَجَدَّدُ الأَحداثُ تِفَاقًا.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>ما meaning de cette histoire ? Réponse : Elle raconte un aventure dans l'ancien temps.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">حكايات و مغامرات</div>
      <p>قصة، مغامرة، أحداث.</p>
    </div>
  ),
};

// Unité 2 : Entre hzawl et el jed - بين الهزل والجد
const chapitre2: Scene = {
  kicker: 'Arabe · Chapitre 2',
  title: 'بين الهزل والجد',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      {/* Scène vécue : analyse d'une texte humoristique */}
      <div className="scene-vécu">
        <p>نص humoristique: "الشيخ وضيفه" - l'élève identifie les caractères comiques.</p>
        <button className="btn-run" onClick={() => alert('اقرأ النص')}>
          Lire le texte
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Analyse</span>
        <p>Identifier le type de texte et ses caractéristiques. Le texte alterne entre l'humour et la sérieux. Page 45 du manuel CNP.</p>
      </div>
      <p>يَتَضَمَّنُ النَّصُّ مواقِفَ كומיתً، وَيَخُصِّصُ الْحَالَ فِي إطْرَافٍ مُعَيَّنَة. فَالْهُزْلُ فِيهِ تَتَنَاوَلُ الْأَحْوَالَ المألوفةَ وَالْمَسلَاتِ الدَّرْبِيَّةِ، وَالْجِدُّ يَتَنَاوَلُ الأَمْثِلَةَ الجِدِّ وَالْقَضَايَا.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>ما طبيعة النص الأدبي في هذه القطعة ؟ Réponse : Un texte qui mélange humour et sérieux.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">بين الهزل والجد</div>
      <p>محتوى، يضحك، Characteristics.</p>
    </div>
  ),
};

// Unité 3 : L'aocourcie - القصيدة القصيرة
const chapitre3: Scene = {
  kicker: 'Arabe · Chapitre 3',
  title: 'القصيدة القصيرة',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      {/* Scène vécue : récitation et réponse sur la poésie courte */}
      <div className="scene-vécu">
        <p>قراءة extracted from a short poem. L'élève résume les images.</p>
        <button className="btn-run" onClick={() => alert('اقرأ القصيدة')}>
          Lire la poésie
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Structure</span>
        <p>Le poème court a une introduction, un développement, une chute. Page 67 du manuel CNP.</p>
      </div>
      <p>تَتَبَعهَا نَصُّ القَصَّةِ القَصِيرَةَ: اِلتِقَاءُ بَيْنَ العَيّنَينِ، ثُمَّ التَوَطُّفُ، ثُمَّنِهَايَاةٌ غَيَّرَتِ المَآل. فِي القَصَّةِ القَصِيرَةِ، يَتَكَثَّرُ الأَحداثُ فِي فضاءٍ مُقَنَّدٍ، وَتَتَزَوَّجُ النِّهَايَةُ بِغَيرِ تَطْوِيلٍ.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>ما هي هيكلية القصيدة القصيرة ؟ Réponse : exposition, développement, chute.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">القصيدة القصيرة</div>
      <p>قصيدة، بداية، نهاية.</p>
    </div>
  ),
};

// Unité 4 : Feuilles linguistiques - تمارين لغوية
const chapitre4: Scene = {
  kicker: 'Arabe · Chapitre 4',
  title: 'تمارين لغوية',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      {/* Scène vécue : exercice de grammaire */}
      <div className="scene-vécu">
        <p>تمرين: تحويل الجملة من الماضي إلى المضارع. L'élève transforme la phrase.</p>
        <button className="btn-run" onClick={() => alert('افعل التمرين')}>
          Faire l'exercice
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Grammaire</span>
        <p>La transformation de temps: passé → présent. Page 89 du manuel CNP.</p>
      </div>
      <p>تَتَحَوَّلُ الجُملةُ مِنَ الْمَاضِي إِلَى الْحَالِ المُضَارِعِ بِتَغْيِيرِ أَحرفِ الْعَطْفِ وَالْفِعْلِ. فَالْمَضَارِعُ تُصْنَعُ بِأَحَدِ ثُلَاثَةِ أَحْيَانِ.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Comment transforme-t-on une phrase du passé au présent ? Réponse : en changeant les verbes.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">تمارين لغوية</div>
      <p>تحويل، زمان، فعل.</p>
    </div>
  ),
};

export default function ArabeLesson() {
  return (
    <div className="lesson" dir="rtl" lang="ar">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <Link to="/matiere/arabe">Arabe</Link>
        <span className="sep">/</span>
        <span className="cur">Leçon</span>
      </nav>

      <header className="lesson-top">
        <div>
          <div className="kicker">Arabe · 1ʳᵉ année secondaire</div>
          <h1>Tout le programme</h1>
        </div>
        <div className="lt-meta">
          <span className="lt-sub">4 unités · lecture et écriture</span>
        </div>
      </header>

      <StageRail
        stages={[{ k: 'épisode', label: 'Épisode' }, { k: 'recap', label: 'Rappel' }]}
        current="épisode"
        done={[]}
        onPick={() => {}}
      />

      <main className="lesson-main">
        <EpisodePlayer scenes={[chapitre1, chapitre2, chapitre3, chapitre4]} onFinish={() => console.log('Lesson finished')} finishLabel="Terminé" />
      </main>
    </div>
  );
}