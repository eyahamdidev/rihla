import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

// Histoire: 1ere annee secondaire, 15 chapitres
// Langue du livre CNP : arabe (lang: ar)
// Interface chrome reste français.
// Corps des chapitres en arabe, RTL.

// Chapitre 1 : Carthage punique et rayonnement mediterraneen
const chapitre1: Scene = {
  kicker: 'Histoire · Chapitre 1',
  title: 'Carthage punique et rayonnement mediterraneen',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez Carthage antique. Le guide vous dit : Bienvenue a Carthage, cite phenicienne fondee en 814 av. J.-C. Notre mission : trouver le document sur les institutions puniques.</p>
        <p>Vous marchez dans les ruelles, interrogez le marchand, observez le port. Tapez sur le document pour le recuperer.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission Carthage')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude d'une civilisation antique par l'analyse de ses institutions, de son commerce et de son architecture. Page 15 du manuel CNP.</p>
      </div>
      <p>Carthage, cite phenicienne fondee vers 814 av. J.-C., est devenue un pole mediterraneen majeur. On y etudie ses institutions politiques, sa religion et son rayonnement culturel.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la date traditionnelle de fondation de Carthage ? Reponse : 814 av. J.-C.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Carthage punique</div>
      <p>Cite, institutions, commerce.</p>
    </div>
  ),
};

// Chapitre 2 : La Rome antique
const chapitre2: Scene = {
  kicker: 'Histoire · Chapitre 2',
  title: 'La Rome antique',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez Rome antique. Le guide vous dit : Bienvenue a Rome, capitale de l'empire. Notre mission : comprendre le systeme de citoyennete.</p>
        <p>Vous visitez le Forum, posez la question a un citoyen romain, assistez a une seance au Senat. Tapez sur le tableau pour noter vos observations.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission Rome')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Analyse de l'organisation politique romaine, du droit et de la citoyennete. Page 23 du manuel CNP.</p>
      </div>
      <p>Rome a domine le bassin mediterraneen pendant plusieurs siecles. On y etudie son organisation politique, son droit et sa civilisation.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est le nom du premier empereur de Rome ? Reponse : Auguste.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Rome antique</div>
      <p>Empire, droit, citoyennete.</p>
    </div>
  ),
};

// Chapitre 3 : L'Eglise chretienne
const chapitre3: Scene = {
  kicker: 'Histoire · Chapitre 3',
  title: 'L\'Eglise chretienne',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les premiers siecles du christianisme. Le guide vous dit : Bienvenue au temps des martyrs. Notre mission : trouver le temoignage d'un temoin oculaire.</p>
        <p>Vous visitez les catacombes, interrogez un chretien cache, assistez a une priere secrete. Tapez sur la croix pour marquer votre conclusion.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission Eglise')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude de la diffusion du christianisme a travers les temoignages et les sources archeologiques. Page 34 du manuel CNP.</p>
      </div>
      <p>L'Eglise chretienne s'est developpee dans un contexte de persecution puis d'acceptation imperiale.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle a ete la reaction des Romains face au christianisme au debut ? Reponse : persecution.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Eglise chretienne</div>
      <p>Christianisme, catacombes, temoignage.</p>
    </div>
  ),
};

// Chapitre 4 : L'ere arabe et la conquete musulmane
const chapitre4: Scene = {
  kicker: 'Histoire · Chapitre 4',
  title: 'L\'ere arabe et la conquete musulmane',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez la conquete musulmane de l'Ifriqiya. Le guide vous dit : Bienvenue au VIIe siecle. Notre mission : retrouver le texte du pacte de paix.</p>
        <p>Vous marchez sur les sites de bataille, posez la question au guide arabe, assistez a la signature du pacte. Tapez sur le parchemin pour le saisir.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission conquete')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Analyse des sources arabes sur la conquete musulmane de l'Afrique du Nord. Page 45 du manuel CNP.</p>
      </div>
      <p>La conquete musulmane de l'Ifriqiya au VIIe siecle a transforme le paysage religieux et culturel de la region.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle a ete l'impact de la conquete musulmane sur l'Ifriqiya ? Reponse : transformation religieuse et culturelle.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Ere arabe</div>
      <p>Conquete, pacte, Ifriqiya.</p>
    </div>
  ),
};

// Chapitre 5 : Ifriqiya sous les Omeyyades
const chapitre5: Scene = {
  kicker: 'Histoire · Chapitre 5',
  title: 'Ifriqiya sous les Omeyyades',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez Kairouan au temps des Omeyyades. Le guide vous dit : Bienvenue dans la ville sainte. Notre mission : mesurer la grande mosquee.</p>
        <p>Vous visitez la mosquee, mesurez les arcs, interrogez l'imam, notez les proportions. Tapez sur le mihrab pour sauvegarder votre mesure.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission Kairouan')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude de l'urbanisme islamique a travers la grande mosquee de Kairouan. Page 56 du manuel CNP.</p>
      </div>
      <p>Kairouan est devenue la capitale religieuse et culturelle de l'Ifriqiya sous les Omeyyades.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est l'element central de la grande mosquee de Kairouan ? Reponse : la cour interieure.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Ifriqiya omeyyade</div>
      <p>Kairouan, grande mosquee, urbanisme.</p>
    </div>
  ),
};

// Chapitre 6 : Les dynasties berberes
const chapitre6: Scene = {
  kicker: 'Histoire · Chapitre 6',
  title: 'Les dynasties berberes',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les montagnes Atlas. Le guide vous dit : Bienvenue chez les Berberes. Notre mission : identifier le drapeau de la dynastie.</p>
        <p>Vous rencontrez un chef berbere, posez la question sur son drapeau, observez les symboles, choisissez la bonne reponse. Tapez sur le drapeau pour valider.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission Berberes')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude des dynasties berberes en Ifriqiya entre le Xe et le XIIe siecle. Page 67 du manuel CNP.</p>
      </div>
      <p>Plusieurs dynasties berberes ont regi l'Ifriqiya entre le Xe et le XIIe siecle.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel nom portait la dynastie berbere qui a regne a Carthage au Xe siecle ? Reponse : les Zirides.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Dynasties berberes</div>
      <p>Zirides, Hammadides, Atlas.</p>
    </div>
  ),
};

// Chapitre 7 : L'arrivee des Normands
const chapitre7: Scene = {
  kicker: 'Histoire · Chapitre 7',
  title: 'L\'arrivee des Normands',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez la cote mediterraneenne. Le guide vous dit : Attention, les Normands approchent. Notre mission : proteger la ville.</p>
        <p>Vous rencontrez les habitants, choisissez de construire des murs ou de negocier, observez l'issue. Tapez sur le bouton murs ou negotiations pour choisir.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission Normands')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Analyse des invasions normandes en Mediterranee au XIe siecle et leurs impacts. Page 78 du manuel CNP.</p>
      </div>
      <p>Les Normands ont mene des invasions en Mediterranee au XIe siecle, touchant aussi les cotes d'Ifriqiya.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle a ete la reaction des villes cotieres face aux Normands ? Reponse: construction de fortifications ou negotiations.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Normands</div>
      <p>Invasions, fortifications, Mediterranee.</p>
    </div>
  ),
};

// Chapitre 8 : La dynastie husseinide
const chapitre8: Scene = {
  kicker: 'Histoire · Chapitre 8',
  title: 'La dynastie husseinide',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez le palais de la Kasbah. Le guide vous dit : Bienvenue au palais husseinide. Notre mission : trouver le decret de reforme.</p>
        <p>Vous visitez les salles, interrogez le vizir, lisez les documents, choisissez les reformes a garder. Tapez sur le document pour le sauvegarder.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission Husseinide')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude de la reforme husseinide au XIXe siecle et ses impacts politiques. Page 89 du manuel CNP.</p>
      </div>
      <p>La dynastie husseinide a regne sur la Tunisie de 1705 a 1957, avec des reformes notables au XIXe siecle.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel vizir a conduit les reformes husseinides au XIXe siecle ? Reponse: Khaznadar.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Dynastie husseinide</div>
      <p>Kasbah, vizir, reformes.</p>
    </div>
  ),
};

// Chapitre 9 : La colonisation francaise
const chapitre9: Scene = {
  kicker: 'Histoire · Chapitre 9',
  title: 'La colonisation francaise',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez Tunis francaise. Le guide vous dit : Bienvenue sous administration coloniale. Notre mission : documenter les changements urbains.</p>
        <p>Vous marchez dans la ville nouvelle, comparez avec la medina, interrogez l'administrateur, notez les differences. Tapez sur la difference pour la sauvegarder.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission colonisation')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Analyse de la colonisation francaise en Tunisie et ses impacts sur la societe. Page 101 du manuel CNP.</p>
      </div>
      <p>La Tunisie est devenue une colonie francaise en 1881, avec des transformations urbaines et sociales majeures.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle annee la Tunisie est-elle devenue colonie francaise ? Reponse : 1881.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Colonisation francaise</div>
      <p>1881, transformations urbaines, societe.</p>
    </div>
  ),
};

// Chapitre 10 : Le mouvement nationaliste
const chapitre10: Scene = {
  kicker: 'Histoire · Chapitre 10',
  title: 'Le mouvement nationaliste',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous assistez a une reunion nationaliste. Le guide vous dit : Nous luttons pour l'independance. Notre mission : choisir le leader.</p>
        <p>Vous ecoutez les discours, posez la question aux manifestants, choisissez entre les leaders proposes. Tapez sur le nom pour soutenir.</p>
        <button className="btn-run" onClick={() => alert('Demarre mission nationaliste')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude du mouvement nationaliste tunisien et ses leaders au XXe siecle. Page 112 du manuel CNP.</p>
      </div>
      <p>Le mouvement nationaliste a mene a l'independance de la Tunisie en 1956.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qui a ete le premier president de la Tunisie independante ? Reponse : Habib Bourguiba.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Mouvement nationaliste</div>
      <p>Independance, Bourguiba, 1956.</p>
    </div>
  ),
};

// Chapitre 11 : L'independance
const chapitre11: Scene = {
  kicker: 'Histoire · Chapitre 11',
  title: 'L\'independance',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous assistez au proclamation de l'independance. Le guide vous dit : C'est un jour historique ! Notre mission : ecrire la premiere phrase du manifeste.</p>
        <p>Vous entendez le discours, notez la premiere phrase, tapez sur le texte pour le sauvegarder dans votre carnet.</p>
        <button className="btn-run" onClick={() => alert('Demarre independance')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Documentation de l'independance de la Tunisie et du discours du 20 mars 1956. Page 123 du manuel CNP.</p>
      </div>
      <p>La Tunisie est devenue independante le 20 mars 1956.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle date marque l'independance de la Tunisie ? Reponse : 20 mars 1956.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Independance</div>
      <p>20 mars 1956, manifeste, souverainete.</p>
    </div>
  ),
};

// Chapitre 12 : La republique
const chapitre12: Scene = {
  kicker: 'Histoire · Chapitre 12',
  title: 'La republique',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez la Tunisie independante. Le guide vous dit : Bienvenue dans la republique. Notre mission : identifier les institutions nouvelles.</p>
        <p>Vous visitez l'assemblee, posez la question aux deputes, observez le fonctionnement, choisissez l'institution correcte. Tapez sur l'institution pour valider.</p>
        <button className="btn-run" onClick={() => alert('Demarre republique')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude de l'etablissement de la republique tunisienne et de sa constitution. Page 134 du manuel CNP.</p>
      </div>
      <p>La Tunisie est proclamee republique le 25 juillet 1957.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle date marque la proclamation de la republique tunisienne ? Reponse : 25 juillet 1957.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Republique</div>
      <p>25 juillet 1957, constitution, institutions.</p>
    </div>
  ),
};

// Chapitre 13 : Les reformes post-independance
const chapitre13: Scene = {
  kicker: 'Histoire · Chapitre 13',
  title: 'Les reformes post-independance',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les programmes de developpement. Le guide vous dit : Nous batissions la nation. Notre mission : choisir le projet prioritaire.</p>
        <p>Vous examinez les projets (education, sante, industrie), posez la question aux experts, choisissez le plus urgent. Tapez sur votre choix pour le sauvegarder.</p>
        <button className="btn-run" onClick={() => alert('Demarre reformes')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Analyse des reformes post-independance en Tunisie dans les secteurs de l'education et de la sante. Page 145 du manuel CNP.</p>
      </div>
      <p>Plusieurs reformes ont ete menees apres 1956 dans l'education, la sante et l'industrie.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel secteur a recu la priorite dans les premieres reformes post-independance ? Reponse : l'education.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Reformes post-independance</div>
      <p>Education, sante, industrie.</p>
    </div>
  ),
};

// Chapitre 14 : La societe tunisienne contemporaine
const chapitre14: Scene = {
  kicker: 'Histoire · Chapitre 14',
  title: 'La societe tunisienne contemporaine',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez la Tunisie d'aujourd'hui. Le guide vous dit : Societe moderne en transformation. Notre mission : observer les changements.</p>
        <p>Vous marchez dans les quartiers, observez l'architecture, interrogez les habitants, notez vos observations. Tapez sur note pour sauvegarder.</p>
        <button className="btn-run" onClick={() => alert('Demarre societe')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Etude de la societe tunisienne contemporaine : demographie, urbanisation, defis sociaux. Page 156 du manuel CNP.</p>
      </div>
      <p>La societe tunisienne est marquee par la demographie, l'urbanisation rapide et des defis sociaux.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les principaux defis de la societe tunisienne contemporaine ? Reponse : demographie, urbanisation, sociaux.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Societe contemporaine</div>
      <p>Demographie, urbanisation, defis.</p>
    </div>
  ),
};

// Chapitre 15 : Les defis modernes
const chapitre15: Scene = {
  kicker: 'Histoire · Chapitre 15',
  title: 'Les defis modernes',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les enjeux actuels. Le guide vous dit : Notre epoque presente de nouveaux defis. Notre mission : identifier le defi majeur.</p>
        <p>Vous examinez les options (environnement, technologie, diplomatie), posez la question aux experts, choisissez le plus pressing. Tapez sur votre choix pour le sauvegarder.</p>
        <button className="btn-run" onClick={() => alert('Demarre defis')}>
          Commencer la mission
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode historique</span>
        <p>Analyse des defis modernes en Tunisie : environnement, technologie, relations internationales. Page 167 du manuel CNP.</p>
      </div>
      <p>La Tunisie fait face aujourd'hui a des defis en environnement, technologie et relations internationales.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les trois defis majeurs de la Tunisie contemporaine ? Reponse : environnement, technologie, relations internationales.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Defis modernes</div>
      <p>Environnement, technologie, diplomatie.</p>
    </div>
  ),
};

export default function HistoireLesson() {
  return (
    <div className="lesson" dir="rtl" lang="ar">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matieres</Link>
        <span className="sep">/</span>
        <Link to="/matiere/histoire">Histoire</Link>
        <span className="sep">/</span>
        <span className="cur">Lecon</span>
      </nav>

      <header className="lesson-top">
        <div>
          <div className="kicker">Histoire · 1ere annee secondaire</div>
          <h1>Tout le programme</h1>
        </div>
        <div className="lt-meta">
          <span className="lt-sub">15 chapitres · histoire et civilisation</span>
        </div>
      </header>

      <StageRail
        stages={[{ k: 'episode', label: 'Episode' }, { k: 'recap', label: 'Rappel' }]}
        current="episode"
        done={[]}
        onPick={() => {}}
      />

      <main className="lesson-main">
        <EpisodePlayer scenes={[chapitre1, chapitre2, chapitre3, chapitre4, chapitre5, chapitre6, chapitre7, chapitre8, chapitre9, chapitre10, chapitre11, chapitre12, chapitre13, chapitre14, chapitre15]} onFinish={() => console.log('Lesson finished')} finishLabel="Termine" />
      </main>
    </div>
  );
}