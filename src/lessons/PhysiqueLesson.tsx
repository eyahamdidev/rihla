import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Physique: 1ère année secondaire, 17 activités ---------- */

// Activité 1 : Le phénomène d'électrisation
const acte1: Scene = {
  kicker: 'Physique · Activité 1',
  title: 'Le phénomène d\'électrisation',
  body: (
    <div>
      {/* Experience: student observes phenomenon */}
      <div className="experience-scene">
        <p>Expérience : frotte un ballon contre un manteau de laine.</p>
        <p>Observe : le ballon attire les petits papiers déchirés.</p>
        <p>L'élève prédit : est-ce que le ballon va attirer ou repousser ?</p>
        <button className="btn-exp" onClick={() => alert('Démarre simulation frottement')}>
          Lancer l\'expérience
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Observation</span>
        Après frottement, le ballon attire les petits papiers déchirés.
      </div>
      <p>L\'électrisation est le phénomène par lequel des objets acquièrent une charge électrique. On frotte un ballon contre un manteau, les électrons se déplacent.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Frotter le ballon. 2° Approcher les papiers. 3° Noter l\'attraction.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu\'est-ce que l\'électrisation ? Réponse : acquisition de charge électrique par frottement.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Électrisation</div>
      <p>Frottement, charge, attraction.</p>
    </div>
  ),
};

// Activité 2 : Loi de Coulomb
const acte2: Scene = {
  kicker: 'Physique · Activité 2',
  title: 'Loi de Coulomb',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : deux charges électriques à distance r.</p>
        <p>L\'élève fait varier la distance et la charge, observe la force.</p>
        <button className="btn-exp" onClick={() => alert('Démarre simulation Coulomb')}>
          Lancer la simulation
        </button>
      </div>
      <p>La loi de Coulomb décrit la force d\'attraction ou de répulsion entre deux charges électriques. F = k * |q1 * q2| / r².</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        F = k * |q1 * q2| / r².
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de la loi de Coulomb ? Réponse : F = k * |q1 * q2| / r².</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Loi de Coulomb</div>
      <p>Force, charges, distance.</p>
    </div>
  ),
};

// Activité 3 : Circuit électrique simple
const acte3: Scene = {
  kicker: 'Physique · Activité 3',
  title: 'Circuit électrique simple',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : ferme un circuit avec pile, lampe, fil.</p>
        <p>L\'élève connecte les fils et allume la lampe.</p>
        <button className="btn-exp" onClick={() => alert('Démarre circuit électrique')}>
          Lancer le circuit
        </button>
      </div>
      <p>Un circuit électrique simple comprend une source, un récepteur et des conducteurs.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Connecter la pile. 2° Relier la lampe. 3° Fermer le circuit.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les éléments d\'un circuit simple ? Réponse : source, récepteur, conducteurs.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Circuit simple</div>
      <p>Pile, lampe, fil.</p>
    </div>
  ),
};

// Activité 4 : Puissance électrique
const acte4: Scene = {
  kicker: 'Physique · Activité 4',
  title: 'Puissance électrique',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : mesure la puissance d\'une lampe.</p>
        <p>L\'élève change la tension et l\'intensité, observe la luminosité.</p>
        <button className="btn-exp" onClick={() => alert('Démarre mesure puissance')}>
          Lancer la mesure
        </button>
      </div>
      <p>La puissance électrique est le produit de la tension et de l\'intensité. P = U * I.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        P = U * I.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de la puissance ? Réponse : P = U * I.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Puissance électrique</div>
      <p>Tension, intensité, watt.</p>
    </div>
  ),
};

// Activité 5 : Résistance et loi d'Ohm
const acte5: Scene = {
  kicker: 'Physique · Activité 5',
  title: 'Résistance et loi d\'Ohm',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : fait varier la résistance, mesure l\'intensité.</p>
        <p>L\'élève prédit : si R augmente, I diminue ?</p>
        <button className="btn-exp" onClick={() => alert('Démarre loi d\'Ohm')}>
          Lancer la simulation
        </button>
      </div>
      <p>La loi d\'Ohm : U = R * I. La résistance oppose le passage du courant.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        U = R * I.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la loi d\'Ohm ? Réponse : U = R * I.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Loi d\'Ohm</div>
      <p>Tension, résistance, intensité.</p>
    </div>
  ),
};

// Activité 6 : Série et parallèle
const acte6: Scene = {
  kicker: 'Physique · Activité 6',
  title: 'Série et parallèle',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : monte des lampes en série puis en parallèle.</p>
        <p>L\'élève observe : en série, si une lampe casse, toutes s\'éteignent.</p>
        <button className="btn-exp" onClick={() => alert('Démarre montage série/parallèle')}>
          Lancer le montage
        </button>
      </div>
      <p>En série, le courant est le même. En parallèle, la tension est la même.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Monter en série. 2° Monter en parallèle. 3° Comparer.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle différence entre série et parallèle ? Réponse : série même courant, parallèle même tension.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Série et parallèle</div>
      <p>Montage, courant, tension.</p>
    </div>
  ),
};

// Activité 7 : Champ électrique
const acte7: Scene = {
  kicker: 'Physique · Activité 7',
  title: 'Champ électrique',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : visualise le champ autour de charges.</p>
        <p>L\'élève déplace une charge test, observe la trajectoire.</p>
        <button className="btn-exp" onClick={() => alert('Démarre champ électrique')}>
          Lancer la simulation
        </button>
      </div>
      <p>Le champ électrique est la zone où une charge exerce une force sur une autre charge.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer les charges. 2° Visualiser les lignes. 3° Prédire la force.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu\'est-ce qu\'un champ électrique ? Réponse : zone d\'action d\'une charge sur une autre.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Champ électrique</div>
      <p>Charge, force, trajectoire.</p>
    </div>
  ),
};

// Activité 8 : Potentiel électrique
const acte8: Scene = {
  kicker: 'Physique · Activité 8',
  title: 'Potentiel électrique',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : mesure le potentiel en différents points.</p>
        <p>L\'élève déplace la sonde, lit la tension.</p>
        <button className="btn-exp" onClick={() => alert('Démarre mesure potentiel')}>
          Lancer la mesure
        </button>
      </div>
      <p>Le potentiel électrique est l\'énergie par unité de charge. V = W / q.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        V = W / q.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule du potentiel ? Réponse : V = W / q.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Potentiel électrique</div>
      <p>Énergie, charge, volt.</p>
    </div>
  ),
};

// Activité 9 : Énergie électrique
const acte9: Scene = {
  kicker: 'Physique · Activité 9',
  title: 'Énergie électrique',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : calcule l\'énergie consommée par un appareil.</p>
        <p>L\'élève fait varier P et t, observe E.</p>
        <button className="btn-exp" onClick={() => alert('Démarre calcul énergie')}>
          Lancer le calcul
        </button>
      </div>
      <p>L\'énergie électrique est le produit de la puissance et du temps. E = P * t.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        E = P * t.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de l\'énergie ? Réponse : E = P * t.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Énergie électrique</div>
      <p>Puissance, temps, joule.</p>
    </div>
  ),
};

// Activité 10 : Le mouvement
const acte10: Scene = {
  kicker: 'Physique · Activité 10',
  title: 'Le mouvement',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : observe un mobile sur une piste.</p>
        <p>L\'élève mesure la distance et le temps, calcule la vitesse.</p>
        <button className="btn-exp" onClick={() => alert('Démarre observation mouvement')}>
          Lancer l\'observation
        </button>
      </div>
      <p>La vitesse est la distance parcourue par unité de temps. v = d / t.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        v = d / t.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de la vitesse ? Réponse : v = d / t.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Le mouvement</div>
      <p>Distance, temps, vitesse.</p>
    </div>
  ),
};

// Activité 11 : Ondes mécaniques
const acte11: Scene = {
  kicker: 'Physique · Activité 11',
  title: 'Ondes mécaniques',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : observe la propagation d\'une onde sur une corde.</p>
        <p>L\'élève fait vibrer la corde, observe la propagation.</p>
        <button className="btn-exp" onClick={() => alert('Démarre onde mécanique')}>
          Lancer l\'expérience
        </button>
      </div>
      <p>Les ondes mécaniques se propagent dans un milieu matériel.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Faire vibrer la source. 2° Observer la propagation. 3° Mesurer la vitesse.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu\'est-ce qu\'une onde mécanique ? Réponse : propagation d\'une perturbation dans un milieu matériel.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Ondes mécaniques</div>
      <p>Vibration, propagation, milieu.</p>
    </div>
  ),
};

// Activité 12 : Lumière et optique
const acte12: Scene = {
  kicker: 'Physique · Activité 12',
  title: 'Lumière et optique',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : observe la réfraction de la lumière dans l\'eau.</p>
        <p>L\'élève place un crayon dans l\'eau, observe la déviation.</p>
        <button className="btn-exp" onClick={() => alert('Démarre optique')}>
          Lancer l\'expérience
        </button>
      </div>
      <p>La lumière se propage en ligne droite et peut se réfracter.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Placer le crayon dans l\'eau. 2° Observer la déviation. 3° Noter l\'angle.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu\'est-ce que la réfraction ? Réponse : déviation de la lumière au passage entre deux milieux.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Lumière et optique</div>
      <p>Réfraction, déviation, angle.</p>
    </div>
  ),
};

// Activité 13 : Gravitation et chute libre
const acte13: Scene = {
  kicker: 'Physique · Activité 13',
  title: 'Gravitation et chute libre',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : laisse tomber deux objets de masses différentes.</p>
        <p>L\'élève observe : ils arrivent en même temps.</p>
        <button className="btn-exp" onClick={() => alert('Démarre chute libre')}>
          Lancer la chute
        </button>
      </div>
      <p>La gravitation attire les masses. En chute libre, tous les corps tombent avec la même accélération g.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        F = G * m1 * m2 / r².
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de la gravitation ? Réponse : F = G * m1 * m2 / r².</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Gravitation</div>
      <p>Masse, attraction, accélération.</p>
    </div>
  ),
};

// Activité 14 : Travail et énergie mécanique
const acte14: Scene = {
  kicker: 'Physique · Activité 14',
  title: 'Travail et énergie mécanique',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : pousse un objet sur une surface.</p>
        <p>L\'élève fait varier la force et la distance, observe le travail.</p>
        <button className="btn-exp" onClick={() => alert('Démarre travail mécanique')}>
          Lancer l\'expérience
        </button>
      </div>
      <p>Le travail d\'une force est le produit de la force et du déplacement. W = F * d.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        W = F * d.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule du travail ? Réponse : W = F * d.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Travail et énergie</div>
      <p>Force, déplacement, joule.</p>
    </div>
  ),
};

// Activité 15 : Machines simples
const acte15: Scene = {
  kicker: 'Physique · Activité 15',
  title: 'Machines simples',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : utilise un levier, une poulie, un plan incliné.</p>
        <p>L\'élève compare les forces avec et sans machine.</p>
        <button className="btn-exp" onClick={() => alert('Démarre machines simples')}>
          Lancer l\'expérience
        </button>
      </div>
      <p>Les machines simples modifient la force ou la direction de l\'effort.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Comparer les forces. 2° Noter le gain mécanique. 3° Expliquer.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu\'est-ce qu\'une machine simple ? Réponse : dispositif qui modifie la force ou sa direction.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Machines simples</div>
      <p>Levier, poulie, plan incliné.</p>
    </div>
  ),
};

// Activité 16 : Effet Joule
const acte16: Scene = {
  kicker: 'Physique · Activité 16',
  title: 'Effet Joule',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : fait passer un courant dans un fil résistif.</p>
        <p>L\'élève observe : le fil chauffe.</p>
        <button className="btn-exp" onClick={() => alert('Démarre effet Joule')}>
          Lancer l\'expérience
        </button>
      </div>
      <p>L\'effet Joule est la production de chaleur par passage du courant dans une résistance.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        Q = R * I² * t.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la formule de l\'effet Joule ? Réponse : Q = R * I² * t.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Effet Joule</div>
      <p>Courant, résistance, chaleur.</p>
    </div>
  ),
};

// Activité 17 : Énergie et environnement
const acte17: Scene = {
  kicker: 'Physique · Activité 17',
  title: 'Énergie et environnement',
  body: (
    <div>
      <div className="experience-scene">
        <p>Expérience : compare les sources d\'énergie renouvelables.</p>
        <p>L\'élève évalue l\'impact environnemental de chaque source.</p>
        <button className="btn-exp" onClick={() => alert('Démarre énergie et environnement')}>
          Lancer l\'évaluation
        </button>
      </div>
      <p>Les énergies renouvelables réduisent l\'impact environnemental.</p>
      <div className="callout">
        <span className="co-k">Démarche</span>
        1° Lister les sources. 2° Évaluer l\'impact. 3° Choisir la plus durable.
      </div>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu\'est-ce qu\'une énergie renouvelable ? Réponse : énergie qui se régénère naturellement.</p>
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

export default function PhysiqueLesson() {
  return (
    <div>
      <h1>Physique 1ère année secondaire</h1>
      <div className="physique-lesson-wrapper">
        <EpisodePlayer
          scenes={[acte1, acte2, acte3, acte4, acte5, acte6, acte7, acte8, acte9, acte10, acte11, acte12, acte13, acte14, acte15, acte16, acte17]}
          onFinish={() => console.log('Lesson finished')}
          finishLabel="Terminé"
        />
      </div>
    </div>
  );
}