import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Chimie: 1ère année secondaire, 9 chapitres ---------- */

// Chapitre 1 : Constitution de la matière
const chapitre1: Scene = {
  kicker: 'Chimie · Chapitre 1',
  title: 'Constitution de la matière',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : décompose l'eau en hydrogène et oxygène.</p>
        <p>L'élève fait passer un courant, collecte les gaz, observe les proportions.</p>
        <button className="btn-exp" onClick={() => alert('Démarre électrolyse')}>
          Lancer l'électrolyse
        </button>
      </div>
      <p>La matière est constituée d'atomes. L'eau se décompose en hydrogène et oxygène.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Brancher le courant. 2° Collecter les gaz. 3° Mesurer les volumes.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de l'eau ? Réponse : H₂O.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Constitution matière</div>
      <p>Atomes, molécules, H₂O.</p>
    </div>
  ),
};

// Chapitre 2 : Structure de la matière (microscopique)
const chapitre2: Scene = {
  kicker: 'Chimie · Chapitre 2',
  title: 'Structure de la matière (microscopique)',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : observe les atomes au microscope électronique.</p>
        <p>L'élève change le grossissement, identifie les noyaux et les électrons.</p>
        <button className="btn-exp" onClick={() => alert('Démarre observation microscopique')}>
          Lancer l'observation
        </button>
      </div>
      <p>La matière est constituée d'atomes : noyau (protons + neutrons) et électrons.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Choisir le grossissement. 2° Identifier le noyau. 3° Compter les électrons.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Que contient le noyau ? Réponse : protons et neutrons.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Structure microscopique</div>
      <p>Atome, noyau, électrons.</p>
    </div>
  ),
};

// Chapitre 3 : Structure de la matière (macroscopique)
const chapitre3: Scene = {
  kicker: 'Chimie · Chapitre 3',
  title: 'Structure de la matière (macroscopique)',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : compare les états de la matière (solide, liquide, gaz).</p>
        <p>L'élève chauffe un glaçon, observe la fusion, la vaporisation.</p>
        <button className="btn-exp" onClick={() => alert('Démarre changement d\'état')}>
          Lancer le chauffage
        </button>
      </div>
      <p>Les états de la matière dépendent de la température et de la pression.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Chauffer le glaçon. 2° Observer la fusion. 3° Observer la vaporisation.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les trois états de la matière ? Réponse : solide, liquide, gaz.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Structure macroscopique</div>
      <p>Solide, liquide, gaz.</p>
    </div>
  ),
};

// Chapitre 4 : La dissolution
const chapitre4: Scene = {
  kicker: 'Chimie · Chapitre 4',
  title: 'La dissolution',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : dissous du sel dans l'eau.</p>
        <p>L'élève ajoute du sel progressivement, agite, observe la dissolution.</p>
        <button className="btn-exp" onClick={() => alert('Démarre dissolution')}>
          Lancer la dissolution
        </button>
      </div>
      <p>La dissolution est le mélange d'un soluté dans un solvant.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Ajouter le soluté. 2° Agiter. 3° Observer la dissolution.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce qu'un soluté ? Réponse : substance dissoute dans le solvant.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Dissolution</div>
      <p>Soluté, solvant, solution.</p>
    </div>
  ),
};

// Chapitre 5 : Concentration d'une solution – Solubilité
const chapitre5: Scene = {
  kicker: 'Chimie · Chapitre 5',
  title: 'Concentration d\'une solution – Solubilité',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : change la concentration d'une solution.</p>
        <p>L'élève ajoute de l'eau ou du soluté, mesure la concentration.</p>
        <button className="btn-exp" onClick={() => alert('Démarre concentration')}>
          Lancer la mesure
        </button>
      </div>
      <p>La concentration est la quantité de soluté par unité de volume de solution.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        C = m / V.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de la concentration ? Réponse : C = m / V.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Concentration</div>
      <p>Masse, volume, solubilité.</p>
    </div>
  ),
};

// Chapitre 6 : Notion de réaction chimique
const chapitre6: Scene = {
  kicker: 'Chimie · Chapitre 6',
  title: 'Notion de réaction chimique',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : fais réagir du vinaigre avec du bicarbonate.</p>
        <p>L'élève verse le vinaigre, observe le dégagement de gaz.</p>
        <button className="btn-exp" onClick={() => alert('Démarre réaction')}>
          Lancer la réaction
        </button>
      </div>
      <p>Une réaction chimique transforme des réactifs en produits.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Mélanger les réactifs. 2° Observer les changements. 3° Identifier les produits.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce qu'une réaction chimique ? Réponse : transformation de réactifs en produits.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Réaction chimique</div>
      <p>Réactifs, produits, transformation.</p>
    </div>
  ),
};

// Chapitre 7 : Étude qualitative
const chapitre7: Scene = {
  kicker: 'Chimie · Chapitre 7',
  title: 'Étude qualitative',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : identifie des ions par des tests colorés.</p>
        <p>L'élève ajoute des réactifs, observe la couleur, identifie l'ion.</p>
        <button className="btn-exp" onClick={() => alert('Démarre tests qualitatifs')}>
          Lancer les tests
        </button>
      </div>
      <p>L'étude qualitative identifie la nature des substances présentes.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Ajouter le réactif. 2° Observer la couleur. 3° Identifier l'ion.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce qu'un test qualitatif ? Réponse : identification de la nature d'une substance.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Étude qualitative</div>
      <p>Ions, tests colorés, identification.</p>
    </div>
  ),
};

// Chapitre 8 : Étude quantitative
const chapitre8: Scene = {
  kicker: 'Chimie · Chapitre 8',
  title: 'Étude quantitative',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : dose une solution par titrage.</p>
        <p>L'élève verse le titrant, observe le changement de couleur, lit le volume.</p>
        <button className="btn-exp" onClick={() => alert('Démarre titrage')}>
          Lancer le titrage
        </button>
      </div>
      <p>L'étude quantitative mesure la quantité de substance présente.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Verser le titrant. 2° Observer le virage. 3° Lire le volume.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce qu'un titrage ? Réponse : méthode de dosage par réaction.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Étude quantitative</div>
      <p>Dosage, titrage, volume.</p>
    </div>
  ),
};

// Chapitre 9 : Les hydrocarbures
const chapitre9: Scene = {
  kicker: 'Chimie · Chapitre 9',
  title: 'Les hydrocarbures',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : compare les propriétés des hydrocarbures.</p>
        <p>L'élève observe la combustion, l'odeur, la viscosité.</p>
        <button className="btn-exp" onClick={() => alert('Démarre hydrocarbures')}>
          Lancer l'expérience
        </button>
      </div>
      <p>Les hydrocarbures sont des composés de carbone et d'hydrogène.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Observer la combustion. 2° Noter l'odeur. 3° Comparer la viscosité.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce qu'un hydrocarbure ? Réponse : composé de carbone et d'hydrogène.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Hydrocarbures</div>
      <p>Carbone, hydrogène, combustion.</p>
    </div>
  ),
};

export default function ChimieLesson() {
  return (
    <div>
      <h1>Chimie 1ère année secondaire</h1>
      <div className="chimie-lesson-wrapper">
        <EpisodePlayer
          scenes={[chapitre1, chapitre2, chapitre3, chapitre4, chapitre5, chapitre6, chapitre7, chapitre8, chapitre9]}
          onFinish={() => console.log('Lesson finished')}
          finishLabel="Terminé"
        />
      </div>
    </div>
  );
}