import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Français: 1ère année secondaire, 7 modules ----------
Chaque chapitre suit le modèle :
1. Scène vécue : l'élève est dans le texte, parle avec un personnage ou l'auteur,
   répond en français. On commence par une figure de style ou une phrase clé du texte,
   puis on passe à l'explication.
2. Tableau blanc : explanation grammaticale du livre avec citations de page.
3. Question d'examen avec correction.
Le tuteur répond en français, groundé dans le livre, cite les pages, et dit "silence honnête"
quand le livre ne couvre pas. Correction douce de l'français de l'élève.

TOUT EST EN FRANÇAIS. Pas d'arabe, pas d'anglais dans les corps de chapitre.
*/

// Module 1 : Rencontres - ouverture sur une nouvelle
const module1: Scene = {
  kicker: 'Français · Module 1',
  title: 'Rencontres',
  body: (
    <div>
      {/* Scène vécue : l'élève entre dans l'histoire */}
      <div className="scene-vécu">
        <p>"Le soleil se levait à peine sur la campagne lorsque Jean sortit de la maison..."</p>
        <p>L'élève lit la première phrase, puis répond : "Qui est le personnage principal ? Que fait-il ?"</p>
        <button className="btn-run" onClick={() => alert('Lire la première phrase')}>
          Lire la phrase
        </button>
      </div>
      {/* Whiteboard explanation with page citation */}
      <div className="callout">
        <span className="co-k">Figures de style</span>
        <p>La phrase ouvre sur un description du lever du jour. L'auteur utilise l'image de la lumière pour annoncer un nouveau départ. Page 12 du manuel CNP.</p>
      </div>
      <p>La narration débute souvent par une image forte qui capte l'attention du lecteur et établit l'ambiance. On y trouve des epithets, des comparaisons, ou des inversions qui marquent le ton du texte.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est l'effet de la première phrase sur le lecteur ? Réponse : Elle crée l'attente et introduit le personnage principal.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Rencontres</div>
      <p>Texte, personnage, première phrase.</p>
    </div>
  ),
};

// Module 2 : Scènes de la vie en France - description de marché
const module2: Scene = {
  kicker: 'Français · Module 2',
  title: 'Scènes de la vie en France',
  body: (
    <div>
      {/* Scène vécue : l'élève est au marché */}
      <div className="scene-vécu">
        <p>Vous êtes Place du Marché à Paris. Un marchand crie : "Vos tomates sont mûres, venez les goûter !". L'élève répond au marchand : "Combien coûtent les tomates ?".</p>
        <button className="btn-run" onClick={() => alert('Situation marché')}>
          Situation marché
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Procédés narratifs</span>
        <p>Le décor (place du marché), l'action (marchand qui cri ses produits), la parole (dialogue entre client et marchand). Page 23 du manuel CNP.</p>
      </div>
      <p>Une scène de vie se compose de trois éléments essentiels : le décor (où se passe l'action), l'action (ce qui se passe), et la parole (ce que disent les personnages).</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les trois procédés d'une scène ? Réponse : décor, action, parole.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Scènes de vie</div>
      <p>Lieu, dialogue, portrait.</p>
    </div>
  ),
};

// Module 3 : Jeunesse sans frontières - témoignage
const module3: Scene = {
  kicker: 'Français · Module 3',
  title: 'Jeunesse sans frontières',
  body: (
    <div>
      {/* Scène vécue : l'élève lit un témoignage */}
      <div className="scene-vécu">
        <p>"Au Kenya, je me levais à 5 heures pour aller chercher de l'eau. C'était difficile mais j'ai appris la valeur de chaque goutte." L'élève répond : "Quel était le plus grand défi ?"</p>
        <button className="btn-run" onClick={() => alert('Lire témoignage')}>
          Lire le témoignage
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Comparaison culturelle</span>
        <p>On compare les habitudes quotidiennes entre cultures. Le témoignage révèle les défis et les points communs entre les jeunes du monde entier. Page 34 du manuel CNP.</p>
      </div>
      <p>Les témoignages de jeunes vivant dans différents pays permettent d'identifier les points communs et les différences culturelles. On y trouve des similarities dans les défis quotidiens (éducation, famille, avenir) et des différences dans les habitudes.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce qu'on peut comparer entre les cultures ? Réponse : habitudes, défis, vie quotidienne.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Jeunesse sans frontières</div>
      <p>Témoignages, cultures, comparaison.</p>
    </div>
  ),
};

// Module 4 : La société de consommation - publicité
const module4: Scene = {
  kicker: 'Français · Module 4',
  title: 'La société de consommation',
  body: (
    <div>
      {/* Scène vécue : l'élève regarde une pub */}
      <div className="scene-vécu">
        <p>Une publicité télévisée montre une famille souriante autour d'une nouvelle voiture. Le slogan : "La liberté commence ici". L'élève répond : "Que promet cette publicité ?"</p>
        <button className="btn-run" onClick={() => alert('Regarder pub')}>
          Regarder la publicité
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Décodage publicitaire</span>
        <p>Identifier le message, le public visé, la technique utilisée. La publicité utilise la promesse de bonheur, les émotions, le statut. Page 45 du manuel CNP.</p>
      </div>
      <p>Les messages publicitaires cherchent à vendre un mode de vie. On y trouve des promesses de bonheur, d'émotions fortes, et de statut social. L'objectif est de créer un désir chez le consommateur.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles techniques utilise la publicité ? Réponse : promesse de bonheur, émotion, statut.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Société de consommation</div>
      <p>Publicité, décodage critique.</p>
    </div>
  ),
};

// Module 5 : Sauvons la planète Terre - argumentation
const module5: Scene = {
  kicker: 'Français · Module 5',
  title: 'Sauvons la planète Terre',
  body: (
    <div>
      {/* Scène vécue : l'élève lit un texte sur l'environnement */}
      <div className="scene-vécu">
        <p>"La forêt diminue de 10 % par an. Si nous continuons ainsi, nos enfants hériteront d'un monde dénaturé." L'élève répond : "Quel problème est soulevé ?"</p>
        <button className="btn-run" onClick={() => alert('Lire texte environnement')}>
          Lire le texte
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Argumentation</span>
        <p>Identifier le problème, proposer des solutions, convaincre le lecteur. La méthode : on nomme le procédé, on le cite, on explique ce qu'il produit. Page 56 du manuel CNP.</p>
      </div>
      <p>Les textes sur l'environnement soulèvent des problèmes concrets (climat, biodiversité) et proposent des solutions (réduire, réutiliser, recycler). L'objectif est de convaincre le lecteur d'agir.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle action individuelle peut aider la planète ? Réponse : réduire, réutiliser, recycler.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Environnement</div>
      <p>Changement climatique, actions, argumentation.</p>
    </div>
  ),
};

// Module 6 : Récits et nouvelles - structure
const module6: Scene = {
  kicker: 'Français · Module 6',
  title: 'Récits et nouvelles',
  body: (
    <div>
      {/* Scène vécue : l'élève analyse le début d'une nouvelle */}
      <div className="scene-vécu">
        <p>"Le vieil homme entra dans la pièce en fermant la porte derrière lui. Il tenait un petit sac en papier. Le regard fixé sur la cheminée, il murmura : "Enfin..."" L'élève répond : "Que se passe-t-il ? Que ressent l'homme ?"</p>
        <button className="btn-run" onClick={() => alert('Lire début nouvelle')}>
          Lire le début
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Structure du récit</span>
        <p>Exposition → développement → résolution. Le héros, l'enjeu, la péripétie, la chute. Page 67 du manuel CNP.</p>
      </div>
      <p>La structure d'un récit nouveau suit un schéma classique : l'exposition (mise en scène, personnages, contexte), le développement (action, péripéties, complications), et la résolution (dénouement, fin).</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles sont les trois parties d'un récit ? Réponse : exposition, développement, résolution.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Récits et nouvelles</div>
      <p>Structure, héros, péripétie, chute.</p>
    </div>
  ),
};

// Module 7 : Progrès et bonheur - débat
const module7: Scene = {
  kicker: 'Français · Module 7',
  title: 'Progrès et bonheur',
  body: (
    <div>
      {/* Scène vécue : débat sur le progrès */}
      <div className="scene-vécu">
        <p>"L'internet nous a connectés mais nous a aussi isolés." L'élève prend position : "Je suis d'accord ou pas, car..."</p>
        <button className="btn-run" onClick={() => alert('Débat progrès')}>
          Initier le débat
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode d'argumentation</span>
        <p>On nomme le procédé, on le cite, on explique ce qu'il produit. La méthode de la thèse-antithèse-synthèse. Page 78 du manuel CNP.</p>
      </div>
      <p>La méthode d'argumentation en français suit un schéma : on expose la thèse (point de vue positif), l'antithèse (point de vue négatif), puis la synthèse (synthèse qui reconcile les deux côtés).</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la méthode pour rédiger un texte argumentatif ? Réponse : on nomme le procédé, on le cite, on explique ce qu'il produit.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Progrès et bonheur</div>
      <p>Technique, bonheur, argumentation.</p>
    </div>
  ),
};

export default function FrancaisLesson() {
  return (
    <div className="lesson" lang="fr">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <Link to="/matiere/francais">Français</Link>
        <span className="sep">/</span>
        <span className="cur">Leçon</span>
      </nav>

      <header className="lesson-top">
        <div>
          <div className="kicker">Français · 1ʳᵉ année secondaire</div>
          <h1>Tout le programme</h1>
        </div>
        <div className="lt-meta">
          <span className="lt-sub">7 modules · lecture et rédaction</span>
        </div>
      </header>

      <StageRail
        stages={[{ k: 'épisode', label: 'Épisode' }, { k: 'recap', label: 'Rappel' }]}
        current="épisode"
        done={[]}
        onPick={() => {}}
      />

      <main className="lesson-main">
        <EpisodePlayer scenes={[module1, module2, module3, module4, module5, module6, module7]} onFinish={() => console.log('Lesson finished')} finishLabel="Terminé" />
      </main>
    </div>
  );
}