import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

/* ---------- Civique: 1ère année secondaire, 15 chapitres ---------- */
/* Langue du livre CNP : arabe (lang: ar)
// Interface chrome reste français.
// Corps des chapitres en arabe, RTL.
// Chaque chapitre : simulation institutionnelle avec décisions réelles et conséquences visibles.
// Ordre : municipalité, cour, parlement, constitution, droits/citoyens, démocratie, administration locale,
// services publics, processus électoral, société civile, pratique culturelle, éducation civique,
// médias et citoyenneté, synthèse finale. */

//Chapitre 1: municipalité
const chapitre1: Scene = {
  kicker: 'Civique · Chapitre 1',
  title: 'La municipalité',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous êtes un citoyen qui propose un projet à votre municipalité. Le président du conseil vous dit : 'Bienvenue. Quelle est votre proposition pour améliorer le quartier ?'</p>
        <p>Vous tapez votre proposition : création d'un jardin public. Le conseil débat. Vous choisissez : soutenir le débat (appuyer les arguments) ou clôturer le débat ( voter immédiatement).</p>
        <button className="btn-run" onClick={() => alert('Débat engagé: le conseil discute de votre proposition')}>
          Appuyer le débat
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Vote immédiat sur la proposition')}>
          Voter maintenant
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Étude du fonctionnement municipal, débat démocratique, vote budgétaire. Page 15 du manuel CNP.</p>
      </div>
      <p>La municipalité est l'institution la plus proche des citoyens. Elle gère les services locaux, l'urbanisme et le budget participatif.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est le rôle principal d'une municipalité ? Réponse : Gérer les affaires locales, urbanisme, budget participatif.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Municipalité</div>
      <p>Projet, débat, vote.</p>
    </div>
  ),
};

//Chapitre 2: cour
const chapitre2: Scene = {
  kicker: 'Civique · Chapitre 2',
  title: 'La cour',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous êtes témoin d'un procès relatif à une plainte de voisinage. Le juge vous dit : 'Exposez les faits.' Vous entendez le plaignant et le défendeur. Vous décidez : accepter le témoignage du plaignant ou demander davantage de preuves.</p>
        <button className="btn-run" onClick={() => alert('Témoignage accepté: le juge prend en compte les déclarations')}>
          Accepter le témoignage
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Preuves demandées: enquête supplémentaire ordonnée')}>
          Demander preuves
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Analyse judiciaire, évaluation des preuves, jugement équitable. Page 23 du manuel CNP.</p>
      </div>
      <p>La cour tranche les litiges entre citoyens. Elle garantit le droit à un procès équitable et respecte les lois en vigueur.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est le rôle d'une cour dans la société ? Réponse : Trancher les litiges entre citoyens, garantir un procès équitable.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Cour</div>
      <p>Justice, procès, litiges.</p>
    </div>
  ),
};

//Chapitre 3: parlement
const chapitre3: Scene = {
  kicker: 'Civique · Chapitre 3',
  title: 'Le parlement',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous êtes député·e·se. Le président vous dit : 'Quelle loi proposez-vous pour le débat ?' Vous proposez une loi sur la liberté d'expression. Les autres députés réagissent. Vous choisissez : accepter les amendements ou défendre votre texte tel quel.</p>
        <button className="btn-run" onClick={() => alert('Amendements acceptés: la loi est modifiée par le parlement')}>
          Accepter amendements
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Texte défendu: vote tel quel')}>
          Défendre texte
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Processus législatif, amendements, vote des lois. Page 34 du manuel CNP.</p>
      </div>
      <p>Le parlement débat et vote les lois qui régissent la vie publique. Il représente la volonté du peuple.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la fonction principale du parlement ? Réponse : Débattre et voter les lois.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Parlement</div>
      <p>Loi, amendement, vote.</p>
    </div>
  ),
};

//Chapitre 4: constitution
const chapitre4: Scene = {
  kicker: 'Civique · Chapitre 4',
  title: 'La constitution',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous participez à la ratification de la constitution. Le chef du gouvernement vous dit : 'Acceptez-vous les articles fondamentaux ?' Vous lisez les droits et devoirs. Vous choisissez : ratifier la constitution ou proposer des modifications.</p>
        <button className="btn-run" onClick={() => alert('Constitution ratifiée: elle entre en vigueur')}>
          Ratifier
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Modifications proposées: révision en cours')}>
          Proposer modifications
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Définition constitutionnelle, droits fondamentaux, procédure de révision. Page 45 du manuel CNP.</p>
      </div>
      <p>La constitution établit les principes fondamentaux de l'État. Elle garantit les droits de tous les citoyens et définit les devoirs envers la collectivité.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce que la constitution garantit aux citoyens ? Réponse : Les droits fondamentaux et les devoirs civiques.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Constitution</div>
      <p>Ratification, droits, devoirs.</p>
    </div>
  ),
};

//Chapitre 5: droits citoyens
const chapitre5: Scene = {
  kicker: 'Civique · Chapitre 5',
  title: 'Les droits des citoyens',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous exercez votre droit de réunion pacifique. L'officier de police vous dit : 'Quel est votre sujet de réunion ?' Vous réclamez un espace pour jeunes. Vous choisissez : négocier avec la police ou organiser malgré l'interdiction.</p>
        <button className="btn-run" onClick={() => alert('Négociation: un espace provisoire est accordé')}>
          Négocier
        </button>
                  <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Réunion organisée: risque d\'intervention')}>
            Organiser malgré interdiction
          </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Droits fondamentaux, exercice pacifique, négociation avec les autorités. Page 57 du manuel CNP.</p>
      </div>
      <p>Les droits des citoyens incluent la liberté d'expression, de réunion, de pensée, et le droit de participer à la vie politique.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les droits fondamentaux d'un citoyen ? Réponse : Liberté d'expression, de réunion, de pensée, participation politique.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Droits citoyens</div>
      <p>Expression, réunion, pensée, participation.</p>
    </div>
  ),
};

//Chapitre 6: devoirs citoyens
const chapitre6: Scene = {
  kicker: 'Civique · Chapitre 6',
  title: 'Les devoirs des citoyens',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous participez au service civique communal. Le coordinateur vous dit : 'Quelle tâche effectuez-vous aujourd'hui ?' Vous choisissez : nettoyage du quartier ou aide aux aînés. Vous effectuez la tâche et voyez les réactions des voisins.</p>
        <button className="btn-run" onClick={() => alert('Nettoyage du quartier: les voisins remercient')}>
          Nettoyage quartier
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Aide aux aînés: reconnaissance familiale')}>
          Aide aux aînés
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Devoirs civiques, engagement communautaire, responsabilité collective. Page 67 du manuel CNP.</p>
      </div>
      <p>Les devoirs des citoyens incluent le respect des lois, la participation à la vie communale, le service public, et la défense de la patrie.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les principaux devoirs d'un citoyen ? Réponse : Respect des lois, participation communale, service public.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Devoirs citoyens</div>
      <p>Loi, communal, service public.</p>
    </div>
  ),
};

//Chapitre 7: démocratie
const chapitre7: Scene = {
  kicker: 'Civique · Chapitre 7',
  title: 'La démocratie',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous vivez un cycle démocratique complet. Le facilitateur vous dit : 'Proposez une idée pour le débat communal.' Vous proposez un jardin partagé. Vous débattez avec d'autres joueurs. Vous lancez une campagne électorale virtuelle. Vous votez et voyez les résultats budgétaires.</p>
        <button className="btn-run" onClick={() => alert('Idée proposée: jardin partagé initié')}>
          Proposer idée
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Campagne lancée: citoyens réagissent')}>
          Lancer campagne
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Vote effectué: résultat visible')}>
          Voter
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Cycle démocratique: proposition → débat → campagne → vote → conséquences. Page 78 du manuel CNP.</p>
      </div>
      <p>La démocratie permet aux citoyens de participer aux décisions publiques par le vote, le débat et la participation organisée.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles sont les étapes du cycle démocratique ? Réponse : Proposition → débat → campagne → vote → conséquences.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Démocratie</div>
      <p>Proposition, débat, vote, conséquences.</p>
    </div>
  ),
};

//Chapitre 8: administration locale
const chapitre8: Scene = {
  kicker: 'Civique · Chapitre 8',
  title: 'L administration locale',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous gérez le budget du quartier. Le chef de secteur vous dit : 'Quels projets financer ?' Vous choisissez entre un terrain de sport, une bibliothèque ou des ateliers de formation. Vous voyez le budget alloué et les retards ou avancées.</p>
        <button className="btn-run" onClick={() => alert('Terrain de sport financé: priorité aux jeunes')}>
          Terrain sport
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Bibliothèque financée: priorité à la lecture')}>
          Bibliothèque
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Ateliers formés: priorité aux compétences')}>
          Ateliers formation
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Gestion budgétaire locale, priorisation des projets, suivi des résultats. Page 89 du manuel CNP.</p>
      </div>
      <p>L'administration locale alloue les ressources selon les besoins du quartier. Les choix citoyens déterminent les priorités annuelles.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Comment un quartier décide-t-il de ses priorités budgétaires ? Réponse : Via la participation citoyenne et l'évaluation des besoins.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Administration locale</div>
      <p>Budget, projets, priorités.</p>
    </div>
  ),
};

//Chapitre 9: services publics
const chapitre9: Scene = {
  kicker: 'Civique · Chapitre 9',
  title: 'Les services publics',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous demandez un certificat d'état civil. L'agent vous dit : 'Quels documents apportez-vous ?' Vous rassemblez acte de naissance et pièce d'identité. Vous choisissez : déposer directement ou prendre rendez-vous en ligne. Vous recevez le certificat et voyez le délai traité.</p>
        <button className="btn-run" onClick={() => alert('Dépôt direct: certificat en 2 jours')}>
          Dépôt direct
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Rendez-vous en ligne: certificat en 5 jours')}>
          Rendez-vous en ligne
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Accès aux services publics, démarches administratives, traitement des demandes. Page 99 du manuel CNP.</p>
      </div>
      <p>Les services publics (état civil, santé, école) sont accessibles à tous les citoyens. Les démarches doivent être simples et rapides.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les services publics essentiels ? Réponse : État civil, santé, éducation, sécurité.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Services publics</div>
      <p>État civil, santé, éducation.</p>
    </div>
  ),
};

//Chapitre 10: processus électoral
const chapitre10: Scene = {
  kicker: 'Civique · Chapitre 10',
  title: 'Le processus électoral',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous participez à une élection municipale. Le bureau de vote vous remet un bulletin. Vous choisissez votre candidat pour le conseil municipal. Les votes sont comptés. Vous voyez le candidat élu et la répartition des sièges.</p>
        <button className="btn-run" onClick={() => alert('Vote exprimé: votre voix comptabilisée')}>
          voter
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Comptage des voix: résultat affiché')}>
          Comptage
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Systèmes électoraux, vote, représentation parlementaire. Page 112 du manuel CNP.</p>
      </div>
      <p>L'élection permet aux citoyens de choisir leurs représentants. Chaque vote contribue à la formation du pouvoir communal ou national.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Comment fonctionne le vote dans une élection municipale ? Réponse : Les citoyens votent pour des candidats, les votes sont comptés, le vainqueur est élu.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Processus électoral</div>
      <p>Vote, candidats, représentation.</p>
    </div>
  ),
};

//Chapitre 11: société civile
const chapitre11: Scene = {
  kicker: 'Civique · Chapitre 11',
  title: 'La société civile',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous rejoignez une organisation de la société civile. Le coordinateur vous dit : 'Quelle cause défendez-vous ?' Vous choisissez : environnement, droits des femmes, ou aide scolaire. Vous participez à une action collective et voyez l'impact sur la communauté.</p>
        <button className="btn-run" onClick={() => alert('Action environnement: quartier nettoyé')}>
          Environnement
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Droits des femmes: réunion de sensibilisation')}>
          Droits femmes
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Aide scolaire: cours donnés aux enfants')}>
          Aide scolaire
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Engagement associatif, action collective, impact communautaire. Page 123 du manuel CNP.</p>
      </div>
      <p>La société civile regroupe toutes les organisations indépendantes qui visent l'intérêt général. Les citoyens peuvent y participer pour faire entendre leur voix.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Qu'est-ce que la société civile ? Réponse : Organisations indépendantes qui visent l'intérêt général.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Société civile</div>
      <p>Associations, indépendance, intérêt général.</p>
    </div>
  ),
};

//Chapitre 12: pratique culturelle
const chapitre12: Scene = {
  kicker: 'Civique · Chapitre 12',
  title: 'La pratique culturelle',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous participez à un événement culturel citoyen. L'animateur vous dit : 'Quel rôle jouez-vous ?' Vous choisissez : acteur, spectateur, ou organisateur. Vous vivez l'événement et voyez la participation du public.</p>
                  <button className="btn-run" onClick={() => alert('Rôle d\'acteur: scène jouée avec public')}>
            Acteur
          </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Rôle de spectateur: événement regardé')}>
          Spectateur
        </button>
                  <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Rôle d\'organisateur: événement créé')}>
            Organisateur
          </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Expression culturelle, participation publique, vie citoyenne enrichie. Page 134 du manuel CNP.</p>
      </div>
      <p>La pratique culturelle enrichit la vie citoyenne. Elle favorise le vivre-ensemble et le respect des différences.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Comment la pratique culturelle enrichit-elle la vie citoyenne ? Réponse : Elle favorise le vivre-ensemble et le respect des différences.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Pratique culturelle</div>
      <p>Événement, participation, vivre-ensemble.</p>
    </div>
  ),
};

//Chapitre 13: éducation civique
const chapitre13: Scene = {
  kicker: 'Civique · Chapitre 13',
  title: 'L éducation civique',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous assistez à une classe d'éducation civique. L'enseignant vous dit : 'Quel concept travaillez-vous aujourd'hui ?' Vous choisissez : droits et devoirs, fonctionnement des institutions, ou participation démocratique. Vous explorez le concept et répondez à une situation-type.</p>
        <button className="btn-run" onClick={() => alert('Concept droits et devoirs: définitions clarifiées')}>
          Droits et devoirs
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Fonctionnement institutions: fonctionnement expliqué')}>
          Fonctionnement institutions
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Participation démocratique: scénario de vote')}>
          Participation démocratique
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Enseignement des concepts civiques, compréhension des institutions, exercice pratique. Page 145 du manuel CNP.</p>
      </div>
      <p>L'éducation civique forme les citoyens de demain. Elle leur donne les clés pour comprendre et participer à la vie publique.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est l'objectif de l'éducation civique ? Réponse : Former des citoyens éclairés et participants.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Éducation civique</div>
      <p>Concepts, institutions, participation.</p>
    </div>
  ),
};

//Chapitre 14: médias et citoyenneté
const chapitre14: Scene = {
  kicker: 'Civique · Chapitre 14',
  title: 'Les médias et la citoyenneté',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous analysez un message médiatique sur une question locale. L'éditeur vous dit : 'Quel est le propos de cet article ?' Vous analysez les faits, les opinions, et choisissez : accepter le message, le contester, ou proposer un contre-récit. Vous voyez la réaction du public.</p>
                  <button className="btn-run" onClick={() => alert('Message accepté: public d\'accord')}>
            Accepter
          </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Message contesté: débat ouvert')}>
          Contester
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Contre-récit proposé: nouvelle opinion')} >
          Contre-récit
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Méthode civique</span>
        <p>Critique médiatique, construction du débat public, opinion éclairée. Page 156 du manuel CNP.</p>
      </div>
      <p>Les médias influencent l'opinion publique. Les citoyens doivent analyser les informations, vérifier les sources et former leur propre jugement.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Comment les médias influencent-ils l'opinion publique ? Réponse : En sélectionnant les informations, en donnant la parole à certains acteurs, en cadre du débat.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Médias et citoyenneté</div>
      <p>Information, opinion, jugement critique.</p>
    </div>
  ),
};

//Chapitre 15: synthèse finale
const chapitre15: Scene = {
  kicker: 'Civique · Chapitre 15',
  title: 'Synthèse finale',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-simulation">
        <p>Vous terminez le programme d'éducation civique. Le formateur vous dit : 'Qu'avez-vous retenu comme point clé ?' Vous synthétisez les 15 chapitres en un message citoyen. Vous choisissez votre message final : engagement personnel, appel au vivre-ensemble, ou proposition de projet futur. Votre message est affiché pour tous.</p>
        <button className="btn-run" onClick={() => alert('Message: engagement personnel pour le quartier')}>
          Engagement personnel
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Message: appel au vivre-ensemble')}>
          Vivre-ensemble
        </button>
        <button className="btn-run" style={{marginLeft: '10px'}} onClick={() => alert('Message: proposition de projet futur')}>
          Proposition projet
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Synthèse du programme</span>
        <p>Récapitulatif des 15 chapitres, compétences acquises, voies d'engagement futur. Page 167 du manuel CNP.</p>
      </div>
      <p>Après 15 chapitres, vous avez les clés pour comprendre et participer activement à la vie civique. Continuez votre engagement dans votre communauté.</p>
      <aside>
        <div className="ac-k">Question examen finale</div>
        <p>Quelle est la compétence civique la plus importante acquise ? Réponse : La capacité à participer aux décisions publiques par le vote, le débat et l'action communautaire.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Synthèse finale</div>
      <p>Engagement, vivre-ensemble, projet futur.</p>
    </div>
  ),
};

/* ---------- Default export ---------- */

export default function CiviqueLesson() {
  const [stamp, setStamp] = useState<string | null>(null);

  return (
    <div className="lesson wrap tone-olive" dir="rtl" lang="ar">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <Link to="/matiere/civique">Éducation civique</Link>
        <span className="sep">/</span>
        <span className="cur">Leçon</span>
      </nav>

      <header className="lesson-top">
        <div>
          <div className="kicker">Éducation civique · 1ʳᵉ année secondaire</div>
          <h1>Tout le programme</h1>
        </div>
        <div className="lt-meta">
          <span className="lt-sub">15 chapitres · citoyenneté et société</span>
        </div>
      </header>

      <StageRail
        stages={[{ k: 'épisode', label: 'Épisode' }, { k: 'recap', label: 'Rappel' }]}
        current="épisode"
        done={[]}
        onPick={() => {}}
      />

      <main className="lesson-main">
        <EpisodePlayer scenes={[
          chapitre1, chapitre2, chapitre3, chapitre4,
          chapitre5, chapitre6, chapitre7, chapitre8,
          chapitre9, chapitre10, chapitre11, chapitre12,
          chapitre13, chapitre14, chapitre15
        ]} onFinish={() => setStamp("VISITED")} finishLabel="Terminé" />
      </main>
    </div>
  );
}