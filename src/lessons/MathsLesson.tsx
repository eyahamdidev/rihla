import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';
import * as THREE from 'three';

/* ---------- Maths: 1ère année secondaire, 16 chapitres ---------- */

// Chapitre 1 : Angles (3D interactive protractor - experience first, concept after)
const chapitre1: Scene = {
  kicker: 'Maths · Chapitre 1',
  title: 'Angles',
  body: (
    <div className="protractor-container">
      <canvas
        ref={ref => {
          if (ref) {
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(60, ref.clientWidth / ref.clientHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ canvas: ref, antialias: true });
            renderer.setSize(ref.clientWidth, ref.clientHeight);
            const geometry = new THREE.TorusGeometry(1, 0.1, 16, 64, Math.PI);
            const material = new THREE.MeshStandardMaterial({ color: 0x211c16 });
            const disc = new THREE.Mesh(geometry, material);
            disc.rotation.x = Math.PI / 2;
            scene.add(disc);
            const vertex = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), material);
            scene.add(vertex);
            const ray1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0, 1.5, 8), material);
            ray1.position.set(-0.8, 0.1, 0);
            ray1.rotation.z = Math.PI / 2;
            scene.add(ray1);
            const ray2 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0, 1.5, 8), material);
            ray2.position.set(0.8, 0.1, 0);
            ray2.rotation.z = Math.PI / 6;
            scene.add(ray2);
            const arc = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.15, 16, 32, Math.PI / 6), material);
            arc.rotation.x = Math.PI / 2;
            arc.rotation.z = Math.PI / 6;
            scene.add(arc);
            camera.position.z = 3;
            function animate() { renderer.render(scene, camera); }
            animate();
            let currentAngle = 30;
            let isDragging = false;
            let previousX = 0;
            ref.addEventListener('mousedown', (e) => { isDragging = true; previousX = e.clientX; });
            ref.addEventListener('mouseup', () => { isDragging = false; });
            ref.addEventListener('mousemove', (e) => {
              if (!isDragging) return;
              const delta = e.clientX - previousX;
              currentAngle = Math.max(1, Math.min(179, currentAngle + delta * 0.5));
              ray2.rotation.z = currentAngle * Math.PI / 180;
              previousX = e.clientX;
            });
            ref.addEventListener('wheel', (e) => {
              if (e.deltaY < 0) {
                camera.position.z = Math.max(1, camera.position.z - 0.5);
              } else {
                camera.position.z = Math.min(5, camera.position.z + 0.5);
              }
            });
            const handleResize = () => {
              camera.aspect = ref.clientWidth / ref.clientHeight;
              camera.updateProjectionMatrix();
              renderer.setSize(ref.clientWidth, ref.clientHeight);
            };
            window.addEventListener('resize', handleResize);
            return () => { window.removeEventListener('resize', handleResize); };
          }
        }}
        className="protractor-canvas"
      />
      <div className="whiteboard-callout">
        <span className="co-k">Rappel</span>
        La somme des angles d'un triangle est de 180 degrés.
      </div>
      <p>
        On classe les angles selon leur mesure : aigu (moins de 90 degrés), droit (90 degrés),
        obtus (plus de 90 degrés et moins de 180 degrés), plat (180 degrés).
      </p>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Angles</div>
      <p>Aigu, droit, obtus, plat.</p>
    </div>
  ),
};

// Chapitre 2 : Théorème de Thalès et réciproque
const chapitre2: Scene = {
  kicker: 'Maths · Chapitre 2',
  title: "Théorème de Thalès et sa réciproque",
  body: (
    <div>
      <p>Si deux droites sont interceptées par deux droites parallèles, les segments sont proportionnels.</p>
      <div className="callout">
        <span className="co-k">Exemple</span>
        Dans ΔABC avec DE parallèle à BC, on a AE/AB = AD/AC.
      </div>
      <aside>
        <div className="ac-k">Problème</div>
        Trouver la longueur AD sachant AB=10, AE=4, AC=15.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Théorème</div>
      <p>Proportionnalité avec droites parallèles.</p>
    </div>
  ),
};

// Chapitre 3 : Relations métriques
const chapitre3: Scene = {
  kicker: 'Maths · Chapitre 3',
  title: 'Relations métriques',
  body: (
    <div>
      <p>Dans un triangle rectangle, le carré de l'hypoténuse vaut la somme des carrés des deux autres côtés.</p>
      <div className="callout">
        <span className="co-k">Rappel</span>
        Théorème de Pythagore : l'hypoténuse au carré égale la somme des carrés des autres côtés.
      </div>
      <aside>
        <div className="ac-k">Calcul</div>
        Trouver l'hypoténuse en côtés de 3 et 4.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Théorème</div>
      <p>Théorème de Pythagore.</p>
    </div>
  ),
};

// Chapitre 4 : Parallélogrammes
const chapitre4: Scene = {
  kicker: 'Maths · Chapitre 4',
  title: 'Parallélogrammes',
  body: (
    <div>
      <p>Un parallélogramme est un quadrilatère dont les côtés opposés sont parallèles.</p>
      <div className="callout">
        <span className="co-k">Propriété</span>
        Dans un parallélogramme, les angles opposés sont égaux et les diagonales se coupent en leur milieu.
      </div>
      <aside>
        <div className="ac-k">Exercice</div>
        Montrer que les côtés opposés d'un parallélogramme sont égaux.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Parallélogramme</div>
      <p>Côtés opposés parallèles et égaux.</p>
    </div>
  ),
};

// Chapitre 5 : Cercle et tangente
const chapitre5: Scene = {
  kicker: 'Maths · Chapitre 5',
  title: 'Cercle et tangente',
  body: (
    <div>
      <p>Une tangente à un cercle est une droite qui touche le cercle en exactement un point.</p>
      <div className="callout">
        <span className="co-k">Propriété</span>
        La tangente est perpendiculaire au rayon drawnjusqu'au point de contact.
      </div>
      <aside>
        <div className="ac-k">Construction</div>
        Construire une tangente depuis un point extérieur au cercle.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Cercle</div>
      <p>Rayon, diamètre, tangente.</p>
    </div>
  ),
};

// Chapitre 6 : Aires carrées et rectangulaires
const chapitre6: Scene = {
  kicker: 'Maths · Chapitre 6',
  title: 'Aires carrées et rectangulaires',
  body: (
    <div>
      <p>L'aire d'un carré s'enlève en multipliant la longueur du côté par lui-même.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        Aire du carré = côté × côté = côté².
      </div>
      <aside>
        <div className="ac-k">Calcul</div>
        Trouver l'aire d'un carré de côté 5 cm.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Aire</div>
      <p>côté².</p>
    </div>
  ),
};

// Chapitre 7 : Périmètre des figures
const chapitre7: Scene = {
  kicker: 'Maths · Chapitre 7',
  title: 'Périmètre des figures',
  body: (
    <div>
      <p>Le périmètre d'une figure est la longueur de sa frontière extérieure.</p>
      <div className="callout">
        <span className="co-k">Formule</span>
        Périmètre du carré = 4 × côté.
      </div>
      <aside>
        <div className="ac-k">Calcul</div>
        Trouver le périmètre d'un carré de côté 5 cm.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Périmètre</div>
      <p>4 × côté.</p>
    </div>
  ),
};

// Chapitre 8 : Triangles isocèles
const chapitre8: Scene = {
  kicker: 'Maths · Chapitre 8',
  title: 'Triangles isocèles',
  body: (
    <div>
      <p>Un triangle isocèle a deux côtés égaux et deux angles au base égaux.</p>
      <div className="callout">
        <span className="co-k">Propriété</span>
        Dans un triangle isocèle, l'angle au sommet est différent des angles au base.
      </div>
      <aside>
        <div className="ac-k">Exercice</div>
        Trouver les angles au base si l'angle au sommet est de 40°.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Triangle isocèle</div>
      <p>Deux côtés égaux, deux angles de base égaux.</p>
    </div>
  ),
};

// Chapitre 9 : Somme des angles d'un triangle
const chapitre9: Scene = {
  kicker: 'Maths · Chapitre 9',
  title: 'Somme des angles d\'un triangle',
  body: (
    <div>
      <p>La somme des trois angles intérieurs d'un triangle est toujours de 180 degrés.</p>
      <div className="callout">
        <span className="co-k">Théorème</span>
        Tout triangle : α + β + γ = 180°.
      </div>
      <aside>
        <div className="ac-k">Calcul</div>
        Trouver l'angle manquant si deux angles valent 50° et 60°.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Triangle</div>
      <p>α + β + γ = 180°.</p>
    </div>
  ),
};

// Chapitre 10 : Quadrilatères
const chapitre10: Scene = {
  kicker: 'Maths · Chapitre 10',
  title: 'Quadrilatères',
  body: (
    <div>
      <p>Un quadrilatère est un polygone à quatre côtés.</p>
      <div className="callout">
        <span className="co-k">Types</span>
        Carré, rectangle, rhomboïde, losange, trapèze.
      </div>
      <aside>
        <div className="ac-k">Exercice</div>
        Identifier le type de quadrilatère ayant deux côtés parallèles.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Quadrilatère</div>
      <p>4 côtés, 4 angles.</p>
    </div>
  ),
};

// Chapitre 11 : Similitude
const chapitre11: Scene = {
  kicker: 'Maths · Chapitre 11',
  title: 'Similitude',
  body: (
    <div>
      <p>Deux figures sont similaires si elles ont la même forme mais pas nécessairement la même taille.</p>
      <div className="callout">
        <span className="co-k">Condition</span>
        Deux triangles sont semblables si deux angles et un côté sont proportionnels.
      </div>
      <aside>
        <div className="ac-k">Problème</div>
        Trouver la longueur d'un côté inconnu dans un triangle semblable.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Similitude</div>
      <p>Même forme, taille différente.</p>
    </div>
  ),
};

// Chapitre 12 : Trigonométrie initiale
const chapitre12: Scene = {
  kicker: 'Maths · Chapitre 12',
  title: 'Trigonométrie initiale',
  body: (
    <div>
      <p>Dans un triangle rectangle, les rapports entre les côtés selon les angles définissent les fonctions trigonométriques.</p>
      <div className="callout">
        <span className="co-k">Définitions</span>
        sin α = côté opposé / hypoténuse, cos α = adjacent / hypoténuse, tan α = opposé / adjacent.
      </div>
      <aside>
        <div className="ac-k">Calcul</div>
        Calculer sin 30°, cos 60°, tan 45°.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Trigonométrie</div>
      <p>rapports côtés / angles.</p>
    </div>
  ),
};

// Chapitre 13 : Problèmes avec angles
const chapitre13: Scene = {
  kicker: 'Maths · Chapitre 13',
  title: 'Problèmes avec angles',
  body: (
    <div>
      <p>On résout des problèmes réels en utilisant les propriétés des angles et des triangles.</p>
      <div className="callout">
        <span className="co-k">Exemple</span>
        Un toit à 30° : trouver la hauteur si la portée est 6 m.
      </div>
      <aside>
        <div className="ac-k">Problème</div>
        Un escalier de 3 m de long monte d'une hauteur de 1,5 m : quel est l'angle d'inclinaison ?
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Problème</div>
      <p>Angle d'inclinaison.</p>
    </div>
  ),
};

// Chapitre 14 : Axes de symétrie
const chapitre14: Scene = {
  kicker: 'Maths · Chapitre 14',
  title: 'Axes de symétrie',
  body: (
    <div>
      <p>Un axe de symétrie est une droite qui divise une figure en deux parties identiques.</p>
      <div className="callout">
        <span className="co-k">Propriété</span>
        Un carré a 4 axes de symétrie, un cercle en a une infinité.
      </div>
      <aside>
        <div className="ac-k">Exercice</div>
        Trouver le nombre d'axes de symétrie d'un rectangle non carré.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Symétrie</div>
      <p>Figure divisée en parties identiques.</p>
    </div>
  ),
};

// Chapitre 15 : Solides
const chapitre15: Scene = {
  kicker: 'Maths · Chapitre 15',
  title: 'Solides',
  body: (
    <div>
      <p>Les solides en 3D ont des faces, des arêtes et des sommets.</p>
      <div className="callout">
        <span className="co-k">Exemples</span>
        Cube (6 faces, 12 arêtes, 8 sommets), pavé droit.
      </div>
      <aside>
        <div className="ac-k">Identification</div>
        Nommer les faces, arêtes et sommets d'un pavé droit.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Solide 3D</div>
      <p>Faces, arêtes, sommets.</p>
    </div>
  ),
};

// Chapitre 16 : Statistiques
const chapitre16: Scene = {
  kicker: 'Maths · Chapitre 16',
  title: 'Statistiques',
  body: (
    <div>
      <p>Les statistiques permettent de collecter, présenter et interpréter des données.</p>
      <div className="callout">
        <span className="co-k">Moyenne</span>
        La moyenne arithmétique est la somme des valeurs divisée par leur nombre.
      </div>
      <aside>
        <div className="ac-k">Calcul</div>
        Trouver la moyenne de {3, 5, 7, 9}.
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card">
      <div className="ac-k">Statistiques</div>
      <p>Moyenne, médiane, mode.</p>
    </div>
  ),
};

export default function MathsLesson() {
  return (
    <div>
      <h1>Mathématiques 1ère année secondaire</h1>
      <div className="maths-lesson-wrapper">
        <EpisodePlayer
          scenes={[chapitre1, chapitre2, chapitre3, chapitre4, chapitre5, chapitre6, chapitre7, chapitre8, chapitre9, chapitre10, chapitre11, chapitre12, chapitre13, chapitre14, chapitre15, chapitre16]}
          onFinish={() => console.log('Lesson finished')}
          finishLabel="Terminé"
        />
      </div>
    </div>
  );
}