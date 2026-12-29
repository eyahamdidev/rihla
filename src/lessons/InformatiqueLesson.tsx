import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Informatique: 1ère année secondaire, 6 chapitres ----------
Aucun manuel CNP n'est disponible pour cette matière.
Le tuteur ground sur une banque d'indices + documentation Python publique.
Quand il donne une connaissance générale, il le signale explicitement.
Chaque chapitre : tâche de code à écrire et déboguer, tests à faire passer.
Le tuteur donne des indices seulement, jamais le code.
*/\n
// Chapitre 1 : Initiation à l'algorithmique et au langage Python
const chapitre1: Scene = {
  kicker: 'Informatique · Chapitre 1',
  title: 'Initiation à l\\u2019algorithmique et au langage Python',
  body: (
    <div>
      <div className=\"code-task\">
        <p>Tâche de code : trouvez le bug dans ce programme et corrigez-le. Les tests doivent passer.</p>
        <pre className=\"code-block\">{'nombre = 42\nprint(nombre)\n# Bug : la variable s\\'appelle "nombre" mais on affiche "nombre2"'}</pre>
        <p>Tests attendus : le programme affiche 42.</p>
        <button className=\"btn-run\" onClick={() => alert('Ouvrir l\\'éditeur chapitre 1')}>
          Ouvrir l'éditeur
        </button>
      </div>
      <div className=\"callout\">
        <span className=\"co-k\">Concept</span>
        Une variable stocke une valeur en mémoire. En Python, on utilise le signe = pour l'assignation. Les types entiers s'écrivent sans guillemets.
      </div>
      <p>Déclarer une variable, c'est réserver un espace en mémoire et y associer une valeur. En Python, on utilise le symbole = pour l'assignation. Les types de base sont : entiers (int), nombres à virgule flottante (float), texte (string).</p>
      <aside>
        <div className=\"ac-k\">Question examen</div>
        <p>Quelle est la bonne syntaxe pour déclarer une variable entière en Python ? Réponse : nombre = 42</p>
      </aside>
    </div>
  ),
  aside: (
    <div className=\"aside-card\">
      <div className=\"ac-k\">Variables et types</div>
      <p>Entier, texte, affichage.</p>
    </div>
  ),
};

// Chapitre 2 : Dessiner avec la tortue
const chapitre2: Scene = {
  kicker: 'Informatique · Chapitre 2',
  title: 'Dessiner avec la tortue',
  body: (
    <div>
      <div className=\"code-task\">
        <p>Tâche de code : la tortue doit dessiner un carré. Trouvez le bug et corrigez-le.</p>
        <pre className=\"code-block\">{'repete 4 [avance 50 droite 90]\n# Bug : la tortue tourne à gauche au lieu de droite'}</pre>
        <p>Tests attendus : le dessin forme un carré fermé.</p>
        <button className=\"btn-run\" onClick={() => alert('Ouvrir l\\'éditeur chapitre 2')}>
          Ouvrir l'éditeur
        </button>
      </div>
      <div className=\"callout\">
        <span className=\"co-k\">Concept</span>
        La tortue reçoit des commandes et dessine ce que le code lui demande. Les commandes de base sont : avance, droite, gauche, repete.
      </div>
      <p>La tortue de Sidi Bou dessine ce que ton code lui demande. Chaque commande déplace ou tourne la tortue. La boucle repete exécute les commandes à l'intérieur un nombre de fois donné.</p>
      <aside>
        <div className=\"ac-k\">Question examen</div>
        <p>Quelle commande fait avancer la tortue ? Réponse : avance n</p>
      </aside>
    </div>
  ),
  aside: (
    <div className=\"aside-card\">
      <div className=\"ac-k\">Tortue et dessin</div>
      <p>Avance, tourne, repete.</p>
    </div>
  ),
};

// Chapitre 3 : Variables, conditions et boucles
const chapitre3: Scene = {
  kicker: 'Informatique · Chapitre 3',
  title: 'Variables, conditions et boucles',
  body: (
    <div>
      <div className=\"code-task\">
        <p>Tâche de code : complétez la fonction qui affiche \"Pair\" ou \"Impair\" selon le nombre.</p>
        <pre className=\"code-block\">{'def pair_ou_impair(n):\n    # TODO: compléter cette fonction\n    # Indice : utilisez le modulo %\n    pass\n\n# Tests :\nprint(pair_ou_impair(4))  # attendu : Pair\nprint(pair_ou_impair(7))  # attendu : Impair'}</pre>
        <p>Tests attendus : pair_ou_impair(4) retourne \"Pair\", pair_ou_impair(7) retourne \"Impair\".</p>
        <button className=\"btn-run\" onClick={() => alert('Ouvrir l\\'éditeur chapitre 3')}>
          Ouvrir l'éditeur
        </button>
      </div>
      <div className=\"callout\">
        <span className=\"co-k\">Concept</span>
        L'instruction if/else teste une condition. Le modulo % donne le reste de la division par 2. Une boucle for répète un bloc un nombre de fois donné.
      </div>
      <p>Les conditions permettent de choisir une exécution selon une valeur. La boucle repeat exécute un bloc plusieurs fois. En Python, on utilise if, else, et % pour le reste.</p>
      <aside>
        <div className=\"ac-k\">Question examen</div>
        <p>Que fait l'opérateur % en Python ? Réponse : il donne le reste de la division.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className=\"aside-card\">
      <div className=\"ac-k\">Conditions et boucles</div>
      <p>if, else, modulo, for.</p>
    </div>
  ),
};

// Chapitre 4 : Listes et fonctions
const chapitre4: Scene = {
  kicker: 'Informatique · Chapitre 4',
  title: 'Listes et fonctions',
  body: (
    <div>
      <div className=\"code-task\">
        <p>Tâche de code : complétez la fonction 'somme' qui retourne la somme des éléments d'une liste.</p>
        <pre className=\"code-block\">{'def somme(liste):\n    # TODO: compléter cette fonction\n    # Indice : utilisez une boucle for\n    pass\n\n# Tests :\nprint(somme([1, 2, 3, 4, 5]))  # attendu : 15\nprint(somme([10, 20, 30]))       # attendu : 60'}</pre>
        <p>Tests attendus : somme([1,2,3,4,5]) = 15, somme([10,20,30]) = 60.</p>
        <button className=\"btn-run\" onClick={() => alert('Ouvrir l\\'éditeur chapitre 4')}>
          Ouvrir l'éditeur
        </button>
      </div>
      <div className=\"callout\">
        <span className=\"co-k\">Concept</span>
        Une fonction est définie avec le mot-clé def. Elle peut accepter des paramètres et renvoyer une valeur avec return. Les listes stockent plusieurs valeurs dans l'ordre.
      </div>
      <p>Les listes stockent plusieurs valeurs dans l'ordre. Une fonction encapsule un calcul réutilisable. En Python, on définit une fonction avec def, elle reçoit des paramètres et peut renvoyer un résultat avec return.</p>
      <aside>
        <div className=\"ac-k\">Question examen</div>
        <p>Comment définit-on une fonction en Python qui retourne une valeur ? Réponse : with le mot-clé return</p>
      </aside>
    </div>
  ),
  aside: (
    <div className=\"aside-card\">
      <div className=\"ac-k\">Listes et fonctions</div>
      <p>Liste, fonction, return.</p>
    </div>
  ),
};

// Chapitre 5 : Chaînes de caractères
const chapitre5: Scene = {
  kicker: 'Informatique · Chapitre 5',
  title: 'Chaînes de caractères',
  body: (
    <div>
      <div className=\"code-task\">
        <p>Tâche de code : trouvez le bug dans ce programme d'affichage de prénom.</p>
        <pre className=\"code-block\">{'prenom = input(\"Votre prénom : \")\nnom = input(\"Votre nom : \")\n# Bug : l\\'affichage utilise le mauvais format\nprint(\"Bonjour \" + prenom + \" !\")  # devrait afficher : Bonjour [prénom] !'}</pre>
        <p>Tests attendus : si l'utilisateur entre \"Alice\", le programme affiche \"Bonjour Alice !\".</p>
        <button className=\"btn-run\" onClick={() => alert('Ouvrir l\\'éditeur chapitre 5')}>
          Ouvrir l'éditeur
        </button>
      </div>
      <div className=\"callout\">
        <span className=\"co-k\">Concept</span>
        Les chaînes de caractères s'écrivent entre guillemets. On peut les concaténer avec + ou utiliser f-strings. Les f-strings permettent d'insérer des variables dans le texte.
      </div>
      <p>Les chaînes de caractères (strings) représentent du texte. En Python, on peut les combiner avec +, ou utiliser les f-strings pour insérer des variables dans le texte.</p>
      <aside>
        <div className=\"ac-k\">Question examen</div>
        <p>Que est-ce qu'une f-string en Python ? Réponse : une chaîne de caractères qui commence par f et permet d'insérer des variables {}.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className=\"aside-card\">
      <div className=\"ac-k\">Chaînes de caractères</div>
      <p>Guillemets, concaténation, f-string.</p>
    </div>
  ),
};

// Chapitre 6 : Création d'objets 3D
const chapitre6: Scene = {
  kicker: 'Informatique · Chapitre 6',
  title: 'Création d\\u2019objets 3D',
  body: (
    <div>
      <div className=\"code-task\">
        <p>Tâche de code : complétez la fonction qui calcule le volume d'un cube donné son côté.</p>
        <pre className=\"code-block\">{'def volume_cube(cote):\n    # TODO: compléter cette fonction\n    # Indice : volume = cote ** 3\n    pass\n\n# Tests :\nprint(volume_cube(3))   # attendu : 27\nprint(volume_cube(5))   # attendu : 125'}</pre>
        <p>Tests attendus : volume_cube(3) = 27, volume_cube(5) = 125.</p>
        <button className=\"btn-run\" onClick={() => alert('Ouvrir l\\'éditeur chapitre 6')}>
          Ouvrir l'éditeur
        </button>
      </div>
      <div className=\"callout\">
        <span className=\"co-k\">Concept</span>
        Un objet 3D est défini par ses dimensions. Le volume d'un cube se calcule avec la formule : côté × côté × côté. En Python, on utilise ** pour l'exponentiation.
      </div>
      <p>La création d'objets 3D nécessite de comprendre les coordonnées spatiales. Chaque point a trois coordonnées (x, y, z). Le volume d'un cube se calcule en multipliant le côté par lui-même trois fois.</p>
      <aside>
        <div className=\"ac-k\">Question examen</div>
        <p>Quelle est la formule du volume d'un cube de côté c ? Réponse : c³ = c × c × c</p>
      </aside>
    </div>
  ),
  aside: (
    <div className=\"aside-card\">
      <div className=\"ac-k\">Objets 3D</div>
      <p>Coordonnées, volume, exponentiation.</p>
    </div>
  ),
};

export default function InformatiqueLesson() {
  return (
    <div className=\"lesson wrap tone-sea\">
      <nav className=\"crumbs\" aria-label=\"Fil d'Ariane\">
        <Link to=\"/\">Matières</Link>
        <span className=\"sep\">/</span>
        <Link to=\"/matiere/it\">Informatique</Link>
        <span className=\"sep\">/</span>
        <span className=\"cur\">Leçon</span>
      </nav>

      <header className=\"lesson-top\">
        <div>
          <div className=\"kicker\">Informatique · 1ʳᵉ année secondaire</div>
          <h1>Tout le programme</h1>
        </div>
        <div className=\"lt-meta\">
          <span className=\"lt-sub\">6 chapitres · algorithmique et Python</span>
        </div>
      </header>

      <StageRail
        stages={[{ k: 'épisode', label: 'Épisode' }, { k: 'recap', label: 'Rappel' }]}
        current=\"épisode\"
        done={[]}
        onPick={() => {}}
      />

      <main className=\"lesson-main\">
        <EpisodePlayer scenes={[
          chapitre1, chapitre2, chapitre3, chapitre4,
          chapitre5, chapitre6
        ]} onFinish={() => console.log('Lesson finished')} finishLabel=\"Terminé\" />
      </main>
    </div>
  );
}