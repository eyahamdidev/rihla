import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Technologie: 1ère année secondaire, 13 chapitres ---------- */

// Chapitre 1 : Analyse fonctionnelle d'un système technique
const chapitre1: Scene = {
  kicker: 'Technologie · Chapitre 1',
  title: 'Analyse fonctionnelle d\'un système technique',
  body: (
    <div>
      {/* Build: student reads the need and identifies functions */}
      <div className="build-scene">
        <p>Build : identifie les fonctions globales et techniques du système.</p>
        <p>L'élève lit le besoin, coche les fonctions principales.</p>
        <button className="btn-exp" onClick={() => alert('Démarre analyse fonctionnelle')}>
          Lancer l'analyse
        </button>
      </div>
      {/* Run: student assembles the system */}
      <div className="run-scene">
        <p>Run : assemble les pièces dans l'ordre logique.</p>
        <p>L'élève fait tourner le système et observe le fonctionnement.</p>
        <button className="btn-run" onClick={() => alert('Démontage système')}>
          Faire tourner le système
        </button>
      </div>
      {/* Whiteboard explanation */}
      <div className="callout">
        <span className="co-k">Méthode</span>
        1° Lire le dessin. 2° Repérer les pièces. 3° Comprendre le fonctionnement.
      </div>
      <p>On analyse un système en identifiant ses fonctions globales, ses fonctions techniques et ses chaînes d'énergie. On repère les pièces, les liaisons et le nom de chaque élément.</p>
      <div className="callout">
        <span className="co-k">Méthode</span>
        1° Lire le dessin. 2° Repérer les pièces. 3° Comprendre le fonctionnement.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les trois étapes de l'analyse fonctionnelle ? Réponse : lire le dessin, repérer les pièces, comprendre le fonctionnement.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Analyse fonctionnelle</div>
      <p>Pièces, liaisons, énergie.</p>
    </div>
  ),
};

// Chapitre 2 : Lecture d'un dessin d'ensemble
const chapitre2: Scene = {
  kicker: 'Technologie · Chapitre 2',
  title: 'Lecture d\'un dessin d\'ensemble',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève lit le dessin tiers-angle et identifie les vues.</p>
        <p>Il sélectionne face, côté, haut, et note les dimensions principales.</p>
        <button className="btn-exp" onClick={() => alert('Démarre lecture de dessin')}>
          Lancer la lecture
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le système s'assemble virtuellement selon le dessin.</p>
        <p>L'élève voit le système prendre forme pièce par pièce.</p>
        <button className="btn-run" onClick={() => alert('Assemblage virtuel')}>
          Assemblage virtuel
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Repères</span>
        Vue de face, vue de côté, vue du haut, dimensions.
      </div>
      <p>On apprend à lire un dessin d'ensemble en identifiant les vues principales (face, côté, haut), les dimensions et les annotations. Le format tiers-angle est couramment utilisé.</p>
      <div className="callout">
        <span className="co-k">Repères</span>
        Vue de face, vue de côté, vue du haut, dimensions.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel format de dessin utilise-t-on couramment en technologie ? Réponse : tiers-angle.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Lecture de dessin</div>
      <p>Vues, dimensions, annotations.</p>
    </div>
  ),
};

// Chapitre 3 : Graphe de montage et graphe de démontage
const chapitre3: Scene = {
  kicker: 'Technologie · Chapitre 3',
  title: 'Graphe de montage et graphe de démontage',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève monte le système en suivant le graphe.</p>
        <p>Il connecte les pièces dans l'ordre correct, en respectant la sécurité.</p>
        <button className="btn-exp" onClick={() => alert('Démontage graphe')}>
          Lancer le montage
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le système fonctionne dans l'ordre de montage.</p>
        <p>L'élève fait tourner le système et vérifie chaque étape.</p>
        <button className="btn-run" onClick={() => alert('Test fonctionnement')}>
          Test fonctionnement
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Sécurité</span>
        Démonter en sens inverse du montage, debrancher l'énergie avant toute intervention.
      </div>
      <p>Le graphe de montage montre le système assemblé avec toutes ses pièces et liaisons. Le graphe de démontage montre l'ordre inverse pour démonter le système en toute sécurité.</p>
      <div className="callout">
        <span className="co-k">Sécurité</span>
        Démonter en sens inverse du montage, debrancher l'énergie avant toute intervention.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Avant de démonter un système, quelle étape est indispensable ? Réponse : débrancher l'énergie.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Montage/démontage</div>
      <p>Graphe d'assemblage, ordre inverse, sécurité.</p>
    </div>
  ),
};

// Chapitre 4 : Dessin de définition
const chapitre4: Scene = {
  kicker: 'Technologie · Chapitre 4',
  title: 'Dessin de définition',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève dessine un seul élément avec ses dimensions.</p>
        <p>Il place les cotes, définit les tolérances sur l'espace de dessin.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer dessin')}>
          Lancer le dessin
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le système fabriqué selon le dessin fonctionne.</p>
        <p>L'élève voit le résultat du fraisage ou impression 3D.</p>
        <button className="btn-run" onClick={() => alert('Fabrication')}>
          Voir la fabrication
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Règle</span>
        Un seul élément par dessin, cotes et dimensions claires, normes respectées.
      </div>
      <p>Un dessin de définition représente un seul élément du système avec toutes ses caractéristiques (formes, dimensions, tolérances). C'est le langage commun entre concepteurs et fabricants.</p>
      <div className="callout">
        <span className="co-k">Règle</span>
        Un seul élément par dessin, cotes et dimensions claires, normes respectées.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce qu'un dessin de définition ? Réponse : représente un seul élément avec toutes ses caractéristiques.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Dessin de définition</div>
      <p>Formes, dimensions, tolérances.</p>
    </div>
  ),
};

// Chapitre 5 : Dessin assisté par ordinateur (DAO)
const chapitre5: Scene = {
  kicker: 'Technologie · Chapitre 5',
  title: 'Dessin assisté par ordinateur (DAO)',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève utilise les outils DAO pour créer le dessin.</p>
        <p>Il sélectionne les primitives (lignes, cercles, dimensions) et les place.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer DAO')}>
          Lancer l'outil DAO
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le dessin est exporté et peut être usiné.</p>
        <p>L'élève voit le fichier préparer pour la fraiseuse ou l'imprimante 3D.</p>
        <button className="btn-run" onClick={() => alert('Exporter fichier')}>
          Exporter le fichier
        </button>
      </div>
      <p>Le DAO permet de créer des dessins techniques précis et modifiables.</p>
      <div className="callout">
        <span className="co-k">DAO</span>
        Dessin assisté par ordinateur.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est l'avantage principal du DAO ? Réponse : dessins précis et modifiables.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">DAO</div>
      <p>Outils, lignes, dimensions, modifiables.</p>
    </div>
  ),
};

// Chapitre 6 : Liaisons mécaniques
const chapitre6: Scene = {
  kicker: 'Technologie · Chapitre 6',
  title: 'Liaisons mécaniques',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève assemble les liaisons (roux, roulement, vis).</p>
        <p>Il sélectionne le type de liaison adaptée au système.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer liaison')}>
          Lancer l'assemblage
        </button>
      </div>
      <div className="run-scene">
        <p>Run : la liaison permet le mouvement souhaité.</p>
        <p>L'élève fait tourner le système et vérifie le type de mouvement.</p>
        <button className="btn-run" onClick={() => alert('Tester le mouvement')}>
          Tester le mouvement
        </button>
      </div>
      <p>Les liaisons mécaniques relient les pièces et permettent le mouvement ou le fixe.</p>
      <div className="callout">
        <span className="co-k">Liaisons</roux, roulement, vis.</p>
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel type de liaison permet un mouvement rotatif ? Réponse : roulement.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Liaisons mécaniques</div>
      <p>Roux, roulement, vis, mouvement.</p>
    </div>
  ),
};

// Chapitre 7 : Systèmes combinatoires
const chapitre7: Scene = {
  kicker: 'Technologie · Chapitre 7',
  title: 'Systèmes combinatoires',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève combine plusieurs mécanismes (engrenage, poulie, levier).</p>
        <p>Il sélectionne les éléments et les assemble pour obtenir le mouvement voulu.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer combinaison')}>
          Lancer la combinaison
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le système combiné produit le mouvement complexe.</p>
        <p>L'élève fait tourner l'entrée et observe la sortie.</p>
        <button className="btn-run" onClick={() => alert('Observer la sortie')}>
          Observer la sortie
        </button>
      </div>
      <p>Les systèmes combinatoires associent plusieurs mécanismes pour obtenir un mouvement complexe.</p>
      <div className="callout">
        <span className="co-k">Combinaison</span>
        Engrenage, poulie, levier, mouvement complexe.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels éléments composent un système combinatoire ? Réponse : engrainage, poulie, levier.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Systèmes combinatoires</div>
      <p>Engrenage, poulie, levier, mouvement complexe.</p>
    </div>
  ),
};

// Chapitre 8 : Transmission de puissance
const chapitre8: Scene = {
  kicker: 'Technologie · Chapitre 8',
  title: 'Transmission de puissance',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève dispose les engrenages pour transmettre la puissance.</p>
        <p>Il sélectionne les tailles d'engrenage pour obtenir le rapport voulu.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer transmission')}>
          Lancer la transmission
        </button>
      </div>
      <div className="run-scene">
        <p>Run : la puissance est transmise aux roues ou à l'outil.</p>
        <p>L'élève fait tourner l'entrée et mesure la sortie.</p>
        <button className="btn-run" onClick={() => alert('Mesurer la sortie')}>
          Mesurer la sortie
        </button>
      </div>
      <p>La transmission de puissance transmet le mouvement et le couple d'un élément à un autre.</p>
      <div className="callout">
        <span className="co-k">Transmission</span>
        Engrenage, couple, rapport.</p>
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce que le rapport de transmission ? Réponse : rapport entre les vitesses d'entrée et de sortie.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Transmission de puissance</div>
      <p>Engrenage, couple, rapport.</p>
    </div>
  ),
};

// Chapitre 9 : Matériaux utilisés
const chapitre9: Scene = {
  kicker: 'Technologie · Chapitre 9',
  title: 'Matériaux utilisés',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève choisit les matériaux pour chaque pièce.</p>
        <p>Il compare les propriétés (résistance, poids, coût) et sélectionne.</p>
        <button className="btn-exp" onClick={() => alert('Choisir matériaux')}>
          Lancer le choix
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le système est fabriqué avec les matériaux choisis.</p>
        <p>L'élève voit le résultat : résistance, durabilité du système.</p>
        <button className="btn-run" onClick={() => alert('Voir résultat')}>
          Voir le résultat
        </button>
      </div>
      <p>Le choix des matériaux dépend de l'usage du système.</p>
      <div className="callout">
        <span className="co-k">Matériaux</span>
        Bois, métal, plastique, propriétés.</p>
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel matériau est le plus résistant pour une pièce mécanique ? Réponse : métal.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Matériaux</div>
      <p>Bois, métal, plastique, propriétés.</p>
    </div>
  ),
};

// Chapitre 10 : Automatisme et commande
const chapitre10: Scene = {
  kicker: 'Technologie · Chapitre 10',
  title: 'Automatisme et commande',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève ajoute des capteurs et actionneurs au système.</p>
        <p>Il connecte les entrées (capteurs) et sorties (actionneurs) au contrôleur.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer automatisme')}>
          Lancer l'ajout
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le système réagit aux stimuli.</p>
        <p>L'élève fait varier la commande et observe la réponse du système.</p>
        <button className="btn-run" onClick={() => alert('Varier la commande')}>
          Varier la commande
        </button>
      </div>
      <p>L'automatisme commande le système automatiquement selon des règles.</p>
      <div className="callout">
        <span className="co-k">Automatisme</span>
        Capteurs, actionneurs, contrôleur, réaction.</p>
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les éléments d'un système automatisé ? Réponse : capteurs, actionneurs, contrôleur.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Automatisme et commande</div>
      <p>Capteurs, actionneurs, contrôleur, réaction.</p>
    </div>
  ),
};

// Chapitre 11 : Transmission de mouvement
const chapitre11: Scene = {
  kicker: 'Technologie · Chapitre 11',
  title: 'Transmission de mouvement',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève dispose les engrenages et courroies pour le mouvement.</p>
        <p>Il choisit le rapport de vitesse et le sens de rotation voulus.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer transmission mouvement')}>
          Lancer la configuration
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le mouvement est transmis du moteur à l'outil.</p>
        <p>L'élève fait tourner l'entrée et observe le mouvement de sortie.</p>
        <button className="btn-run" onClick={() => alert('Observer le mouvement')}>
          Observer le mouvement
        </button>
      </div>
      <p>La transmission de mouvement transmet le mouvement d'une partie du système à une autre.</p>
      <div className="callout">
        <span className="co-k">Mouvement</span>
        Engrenage, courroie, vitesse, sens.</p>
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Comment inverser le sens de rotation ? Réponse : engrenage simple ou courroie.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Transmission de mouvement</div>
      <p>Engrenage, courroie, vitesse, sens.</p>
    </div>
  ),
};

// Chapitre 12 : Presse et injection
const chapitre12: Scene = {
  kicker: 'Technologie · Chapitre 12',
  title: 'Presse et injection',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève configure la presse pour le moulage par injection.</p>
        <p>Il ajuste la pression, la température, le temps de moulage.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer presse')}>
          Lancer la configuration
        </button>
      </div>
      <div className="run-scene">
        <p>Run : la pièce est injectée et sort de la presse.</p>
        <p>L'élève voit le cycle complet : fermeture, injection, ouverture.</p>
        <button className="btn-run" onClick={() => alert('Lancer le cycle')}>
          Lancer le cycle
        </button>
      </div>
      <p>La presse par injection produit des pièces plastiques en grande série.</p>
      <div className="callout">
        <span className="co-k">Presse</span>
        Pression, température, temps, série.</p>
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est l'avantage de la presse par injection ? Réponse : production en grande série.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Presse et injection</div>
      <p>Pression, température, temps, série.</p>
    </div>
  ),
};

// Chapitre 13 : Énergie et environnement
const chapitre13: Scene = {
  kicker: 'Technologie · Chapitre 13',
  title: 'Énergie et environnement',
  body: (
    <div>
      <div className="build-scene">
        <p>Build : l'élève compare les sources d'énergie pour le système.</p>
        <p>Il évalue le rendement, l'impact environnemental de chaque source.</p>
        <button className="btn-exp" onClick={() => alert('Démarrer énergie')}>
          Lancer l'évaluation
        </button>
      </div>
      <div className="run-scene">
        <p>Run : le système fonctionne avec la source choisie.</p>
        <p>L'élève fait tourner le système et observe le rendement.</p>
        <button className="btn-run" onClick={() => alert('Observer rendement')}>
          Observer le rendement
        </button>
      </div>
      <p>Les énergies renouvelables réduisent l'impact environnemental des systèmes techniques.</p>
      <div className="callout">
        <span className="co-k">Énergie</source renouvelable, durable, impact.</p>
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est une énergie renouvelable ? Réponse : énergie qui se régénère naturellement.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Énergie et environnement</div>
      <p>Renouvelable, durable, impact.</p>
    </div>
  ),
};

export default function TechnologieLesson() {
  return (
    <div>
      <h1>Technologie 1ère année secondaire</h1>
      <div className="technologie-lesson-wrapper">
        <EpisodePlayer
          scenes={[chapitre1, chapitre2, chapitre3, chapitre4, chapitre5, chapitre6, chapitre7, chapitre8, chapitre9, chapitre10, chapitre11, chapitre12, chapitre13]}
          onFinish={() => console.log('Lesson finished')}
          finishLabel="Terminé"
        />
      </div>
    </div>
  );
}