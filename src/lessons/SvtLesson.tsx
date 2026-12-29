import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- SVT: 1ère année secondaire, 7 chapitres ---------- */

// Chapitre 1 : Nutrition minérale - student runs five solutions on plants over time
const chapitre1: Scene = {
  kicker: 'SVT · Chapitre 1',
  title: 'Nutrition minérale',
  body: (
    <div>
      {/* Experience: student runs the five solutions on plants */}
      <div className="experience-scene">
        <p>Expérience : cinq tubes avec eau, solution sucre, solution sel, amidon, verdure.</p>
        <p>L'élève fait courir l'expérience : observe la baisse de niveau d'eau dans chaque tube.</p>
        <button className="btn-exp" onClick={() => alert('Démarre simulation des 5 tubes')}>
          Lancer la simulation
        </button>
      </div>
      {/* Whiteboard explanation after experience */}
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer un tube dans un autre contenant d'eau. 2° Observer le niveau. 3° Expliquer la monté ou la descente.
      </div>
      <p>L'expérience des cinq tubes : tube 1 eau, tube 2 solution sucre, tube 3 solution sel, tube 4 amidon, tube 5 verdure. On observe la baisse de niveau d'eau dans chaque tube.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer un tube dans un autre contenant d'eau. 2° Observer le niveau. 3° Expliquer la monté ou la descente.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        Quelle zone d'absorption de l'eau chez la plante ? Réponse : la zone pilifère.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Nutrition minérale</div>
      <p>Cinq tubes, zone d'absorption, osmose.</p>
    </div>
  ),
};

// Chapitre 2 : Nutrition carbonée
const chapitre2: Scene = {
  kicker: 'SVT · Chapitre 2',
  title: 'Nutrition carbonée',
  body: (
    <div>
      {/* Experience: student examines how plants use carbon dioxide */}
      <div className="experience-scene">
        <p>Étude : la plante verte utilise le CO₂ du lumière pour produire de la matière végétale.</p>
        <p>L'élève fait varier la lumière et compte les bulles d'oxygène produites.</p>
        <button className="btn-exp" onClick={() => alert('Démarre simulation lumière/CO₂')}>
          Lancer la simulation
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer la plante sous une lampe. 2° Compter les bulles. 3° Noter le lien lumière/oxygène.
      </div>
      <p>La plante verte utilise le CO₂ de la lumière pour produire de la matière végétale par la photosynthèse.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer la plante sous une lampe. 2° Compter les bulles. 3° Noter le lien lumière/oxygène.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        Que produit la plante en présence de lumière ? Réponse : oxygène et matière végétale.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Nutrition carbonée</div>
      <p>Photosynthèse, CO₂, lumière.</p>
    </div>
  ),
};

// Chapitre 3 : Multiplication végétative
const chapitre3: Scene = {
  kicker: 'SVT · Chapitre 3',
  title: 'Multiplication végétative',
  body: (
    <div>
      {/* Experience: student chooses cutting or layering method */}
      <div className="experience-scene">
        <p>Multiplication : l'élève choisit entre bouturage et marcottage.</p>
        <p>Il sélectionne la partie de la plante à multiplier et voit pousser les racines.</p>
        <button className="btn-exp" onClick={() => alert('Démarre multiplication végétative')}>
          Lancer la multiplication
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Choisir la méthode (bouturage/marcottage). 2° Préparer la bouture. 3° Attendre la racine.
      </div>
      <p>La multiplication végétative permet de produire de nouveaux plants à partir d'une partie de la plante parentale.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Choisir la méthode (bouturage/marcottage). 2° Préparer la bouture. 3° Attendre la racine.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        Quel est l'avantage de la multiplication végétative ? Réponse : obtient un planta identique au parent.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Multiplication végétative</div>
      <p>Bouturage, marcottage, clone.</p>
    </div>
  ),
};

// Chapitre 4 : Diversité microbienne
const chapitre4: Scene = {
  kicker: 'SVT · Chapitre 4',
  title: 'Diversité microbienne',
  body: (
    <div>
      {/* Experience: student uses microscope to observe microbes */}
      <div className="experience-scene">
        <p>Microscope : l'élève faitfocuser sur un échantillon d'eau pondérale.</p>
        <p>Il ajuste le focus et trouve les bactéries et algues unicellulaires.</p>
        <button className="btn-exp" onClick={() => alert('Démarre observation au microscope')}>
          Lancer l'observation
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer l'échantillon sur la lame. 2° Tourner le nœud de mise au point. 3° Identifier les micro-organismes.
      </div>
      <p>La diversité microbienne est grande : on trouve bactéries, algues, champignons dans l'eau, le sol, le corps humain.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer l'échantillon sur la lame. 2° Tourner le nœud de mise au point. 3° Identifier les micro-organismes.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        Qu'est-ce qu'on observe au microscope dans l'eau ? Réponse : bactéries et algues unicellulaires.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Diversité microbienne</div>
      <p>Bactéries, algues, champignons.</p>
    </div>
  ),
};

// Chapitre 5 : Défense de l'organisme
const chapitre5: Scene = {
  kicker: 'SVT · Chapitre 5',
  title: 'Defense de lorganisme',
  body: (
    <div>
      {/* Experience: student simulates the immune response */}
      <div className="experience-scene">
        <p>Simulations : l'élève suit la réponse immunitaire face à un virus.</p>
        <p>Il choisit les cellules T et B, voit la production d'anticorps.</p>
        <button className="btn-exp" onClick={() => alert('Démarre simulation immunité')}>
          Lancer la simulation
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Identifier le pathogène. 2° Activer les cellules T et B. 3° Observer les anticorps.
      </div>
      <p>L'organisme se protège par le système immunitaire : globules blancs, anticorps, mémoire immunitaire.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Identifier le pathogène. 2° Activer les cellules T et B. 3° Observer les anticorps.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        Quel est le rôle des globules blancs ? Réponse : ils combattent les infections.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Défense de l'organisme</div>
      <p>Système immunitaire, globules blancs, anticorps.</p>
    </div>
  ),
};

// Chapitre 6 : Étude d'un paysage local
const chapitre6: Scene = {
  kicker: 'SVT · Chapitre 6',
  title: 'Étude d\'un paysage local',
  body: (
    <div>
      {/* Experience: student moves through habitat and records observations */}
      <div className="experience-scene">
        <p>Terrain : l'élève traverse un paysage local (prairie, haie, ruisseau).</p>
        <p>Il note les espèces végétales et animales rencontrées sur un carnet de terrain.</p>
        <button className="btn-exp" onClick={() => alert('Démarre exploration paysage')}>
          L'exploration
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Se placer en un point du paysage. 2° Observer et noter les espèces. 3° Cartographier les findings.
      </div>
      <p>L'étude d'un paysage local permet de comprendre les relations entre les êtres vivants et leur environnement.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Se placer en un point du paysage. 2° Observer et noter les espèces. 3° Cartographier les findings.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        Quel type d'espèces trouve-t-on en bord de ruisseau ? Réponse : plantes hydrophiles, insectes, amphibiens.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Étude paysage local</div>
      <p>Prairie, haie, ruisseau, espèces.</p>
    </div>
  ),
};

// Chapitre 7 : Étude des roches locales
const chapitre7: Scene = {
  kicker: 'SVT · Chapitre 7',
  title: 'Etude des roches locales',
  body: (
    <div>
      {/* Experience: student identifies rock types in the field */}
      <div className="experience-scene">
        <p>Terrain : l'élève identifie les types de roches (calcaires, schistes, grès) dans un échantillon.</p>
        <p>Il teste la réaction au vinaigre (effervescence pour le calcaire) et la couleur des minéraux.</p>
        <button className="btn-exp" onClick={() => alert('Démarre identification roches')}>
          Lancer l'identification
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Observer la structure de la roche. 2° Tester au vinaigre. 3° Identifier le type roche.
      </div>
      <p>Les roches locales racontent l'histoire géologique du site et de la région.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Observer la structure de la roche. 2° Tester au vinaigre. 3° Identifier le type roche.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        Quel test identifie le calcaire ? Réponse: réaction au vinaigre (effervescence).
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Étude roches locales</div>
      <p>Calcaire, schiste, grès, vinaigre.</p>
    </div>
  ),
};

export default function SvtLesson() {
  return (
    <div>
      <h1>Sciences de la vie et de la terre 1ère année secondaire</h1>
      <div className="svt-lesson-wrapper">
        <EpisodePlayer
          scenes={[chapitre1, chapitre2, chapitre3, chapitre4, chapitre5, chapitre6, chapitre7]}
          onFinish={() => console.log('Lesson finished')}
          finishLabel="Terminé"
        />
      </div>
    </div>
  );
}