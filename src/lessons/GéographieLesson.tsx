import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, EpisodePlayer, ModelAnswer, Recap, StageRail, type RecapItem, type Scene } from '../components/lesson';
import { STAMPS, awardStamp } from '../lib/progress';
import { sound } from '../lib/sound';

// Géographie: 1ère année secondaire, 18 chapitres
// Langue du livre CNP : arabe (lang: ar)
// Interface chrome reste français.
// Corps des chapitres en arabe, RTL.

const unite1: string[] = [
  'التوزع الجغرافي للسكان',
  'الحركة الديمغرافية للسكان',
  'الحراكية المجالية للسكان',
  'الانفجار الحضري',
  'تركيبة المدينة',
  'دراسة حالة القاهرة',
];

const unite2: string[] = [
  'الموارد المائية',
  'الموارد المائية وتوزعها الجغرافي',
  'تعبئة المياه',
  'رهانات الماء',
  'الموارد النفطية: الإنتاج والاستهلاك والمبادلات',
  'رهانات pétrole',
];

const unite3: string[] = [
  'الإنسان والوسط الطبيعي',
  'من المخاطر إلى الكوارث: الزلازل والبراكين',
  'من المخاطر إلى الكوارث: الفيضانات',
  'تدهور الأوساط الطبيعية: مثال التصحر',
  'تدهور الأوساط naturelle: Example forêt méditerranéenne',
  'تدهور الأوساط naturelles: Erosion des côtes',
];

// Chapitre 1 : Distribution géographique de la population en Tunisie
const chapitre1: Scene = {
  kicker: 'Géographie · Chapitre 1',
  title: 'التوزع الجغرافي للسكان',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez la carte de Tunisie. Le guide vous dit : "Bienvenue. Notre mission : identifier la densité de population par région."</p>
        <p>Vous zoomez sur la carte, pannez vers les différentes régions, lisez les chiffres de densité, comparez le Nord et le Sud. Terminez par sélectionner la région la plusdense.</p>
        <button className="btn-run" onClick={() => alert('Démarre distribution')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse de la distribution de la population par région avec lecture de cartes à différentes échelles. Page 12 du manuel CNP.</p>
      </div>
      <p>Le peuplement de la Tunisie est inégal : le littoral est fortement peuplé alors que l'intérieur du pays est plus clairsemé.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelle est la principale caractéristique de la répartition de la population en Tunisie ? Reponse : inégale, forte concentration littorale.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Répartition démographique</div>
      <p>Population, région, densité.</p>
    </div>
  ),
};

// Chapitre 2 : Mouvement démographique
const chapitre2: Scene = {
  kicker: 'Géographie · Chapitre 2',
  title: 'mouvement démograpjique',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les données démographiques. Le guide vous dit : "Notre mission : calculer le taux de croissance."</p>
        <p>Vous lisez les indicateurs (naissance, mortalité, migration), comparez deux périodes, calculez le taux, sélectionnez la tendance.</p>
        <button className="btn-run" onClick={() => alert('Démarre mouvement')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Calcul du taux de croissance démographique à partir des indicateurs de base. Page 23 du manuel CNP.</p>
      </div>
      <p>Le taux de croissance de la population tunisienne a évolué de 2.5% dans les années 1980 à 1.1% aujourd'hui.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les trois indicateurs du mouvement démographique ? Reponse : naissance, mortalité, migration.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Mouvement démographique</div>
      <p>Naissance, mortalité, migration.</p>
    </div>
  ),
};

// Chapitre 3 : Héritageage
const chapitre3: Scene = {
  kicker: 'Géographie · Chapitre 3',
  title: 'Héritageage',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les mouvements de population. Le guide vous dit : "Notre mission : tracer un itinéraire de mobilité."</p>
        <p>Vous parcourez la carte, observez les flux migratoires, tracez un itinéraire typique, identifiez les motivations (travail, études). Terminez par expliquer le choix principal.</p>
        <button className="btn-run" onClick={() => alert('Démarre héricag')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse des flux migratoires et des patterns de mobilité spatiale. Page 34 du manuel CNP.</p>
      </div>
      <p>La mobilité en Tunisie suit des axes Nord-Sud pour le travail et les études supérieures.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles sont les deux principales motivations de la mobilité en Tunisie ? Reponse : travail, études.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Mobilité</div>
      <p>Flux, itinéraire, motivations.</p>
    </div>
  ),
};

// Chapitre 4 : explosion urbaine
const chapitre4: Scene = {
  kicker: 'Géographie · Chapitre 4',
  title: 'explosion urbaine',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez la croissance des villes. Le guide vous dit : "Notre mission : comparer deux villes."</p>
        <p>Vous zoom sur Tunis et Sfax à différentes dates, lisez les indicateurs d'urbanisation, comparez le taux d'urbanisation, choisissez la ville qui a le mieux poussé.</p>
        <button className="btn-run" onClick={() => alert('Démarre urbaine')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Comparaison urbaine à différentes échelles temporelles et lecture de l'étalement urbain. Page 45 du manuel CNP.</p>
      </div>
      <p>La Tunisie a connu une forte urbanisation : le taux d'urbanisation est passé de 35% en 1980 à 68% aujourd'hui.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel a été le taux d'urbanisation en Tunisie en 1980 ? Reponse : 35%.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Urbanisation</div>
      <p>Ville, croissance, taux.</p>
    </div>
  ),
};

// Chapitre 5 : Structure de la ville
const chapitre5: Scene = {
  kicker: 'Géographie · Chapitre 5',
  title: 'Structure de la ville',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez la composition de la ville. Le guide vous dit : "Notre mission : analyser la composition."</p>
        <p>Vous examinez la médina et la ville nouvelle, identifiez les fonctions (résidentiel, commercial, industriel), lisez les cartes d'usage des sols, terminez par un choix d'aménagement.</p>
        <button className="btn-run" onClick={() => alert('Démarre structure')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse de la structure urbaine par usage des sols et fonctions municipales. Page 56 du manuel CNP.</p>
      </div>
      <p>La ville tunisienne se compose d'une médina historique et d'une ville nouvelle urbaine.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles sont les deux parties principales de la ville de Tunis ? Reponse : médina et ville nouvelle.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Structure urbaine</div>
      <p>Médina, ville nouvelle, usage des sols.</p>
    </div>
  ),
};

// Chapitre 6 : Ressources en eau
const chapitre6: Scene = {
  kicker: 'Géographie · Chapitre 6',
  title: 'Ressources en eau',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les ressources en eau. Le guide vous dit : "Notre mission : identifier les ressources."</p>
        <p>Vous cartographiez les barrages, les nappes phréatiques, les stations de dessalement, comparez les ressources superficielles et souterraines, terminez par sélectionner la ressource la plus critique.</p>
        <button className="btn-run" onClick={() => alert('Démarre eau')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Cartographie des ressources en eau et analyse de leur disponibilité et gestion. Page 67 du manuel CNP.</p>
      </div>
      <p>La Tunisie dispose de ressources en eau limitées : 400 m³ par habitant par an, en dessous du seuil de rareté.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est le seuil de rareté en ressources en eau ? Reponse : 500 m³ par habitant par an.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Ressources en eau</div>
      <p>Eau, pénurie, gestion.</p>
    </div>
  ),
};

// Chapitre 7 : Ressources pétrolières
const chapitre7: Scene = {
  kicker: 'Géographie · Chapitre 7',
  title: 'Ressources pétrolières',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les ressources pétrolières. Le guide vous dit : "Notre mission : cartographier la production."</p>
        <p>Vous lisez les cartes de production pétrolière, localisez les principaux champs, comparez la production interne et la consommation, terminez par identifier le principal exportateur.</p>
        <button className="btn-run" onClick={() => alert('Démarre pétrole')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse des ressources pétrolières : production, consommation, échanges internationaux. Page 78 du manuel CNP.</p>
      </div>
      <p>La Tunisie produit du pétrole principalement au large de la côte est, mais dépend des importations pour sa consommation intérieure.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Où la Tunisie produit-elle principalement du pétrole ? Reponse : côte est.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Ressources pétrolières</div>
      <p>Production, exportation, importation.</p>
    </div>
  ),
};

// Chapitre 8 : Risques naturels - séismes
const chapitre8: Scene = {
  kicker: 'Géographie · Chapitre 8',
  title: 'Risques naturels - séismes',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les zones sismiques. Le guide vous dit : "Notre mission : identifier les zones à risque."</p>
        <p>Vous cartographiez les zones sismiques historiques, lisez les cartes de sismicité, comparez la Tunisie avec les régions voisines, terminez par choisir la mesure de prévention principale.</p>
        <button className="btn-run" onClick={() => alert('Démarre séisme')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse des risques sismiques par cartographie historique et comparaison régionale. Page 89 du manuel CNP.</p>
      </div>
      <p>La Tunisie est située dans une zone sismique modérée : des tremblements de terre sont possibles mais rarement destructeurs.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est le niveau de risque sismique de la Tunisie ? Reponse : modéré.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Risques sismiques</div>
      <p>Sismicité, cartographie, prévention.</p>
    </div>
  ),
};

// Chapitre 9 : Risques naturels - inondations
const chapitre9: Scene = {
  kicker: 'Géographie · Chapitre 9',
  title: 'Risques naturels - inondations',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les zones inondables. Le guide vous dit : "Notre mission : cartographier les risques."</p>
        <p>Vous lisez les cartes d'inondation historiques, identifiez les zones à risque le long des fleuves et du littoral, comparez deux bassins versants, terminez par proposer une mesure d'atténuation.</p>
        <button className="btn-run" onClick={() => alert('Démarre inondation')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Cartographie des risques d'inondation et analyse des bassins versants. Page 101 du manuel CNP.</p>
      </div>
      <p>Les inondations saisonnières touchent principalement le bassin de la Merja de Ubes et les zones côtières du Nord.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles sont les zones les plus exposées aux inondations en Tunisie ? Reponse : Nord et bassins versants côtiers.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Risques d'inondation</div>
      <p>Bassin, saisonnier, côtier.</p>
    </div>
  ),
};

// Chapitre 10 : Dégatation
const chapitre10: Scene = {
  kicker: 'Géographie · Chapitre 10',
  title: 'Tdegatation',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les zones désertiques. Le guide vous dit : "Notre mission : identifier la désertification."</p>
        <p>Vous cartographiez les zones touchées, lisez les indicateurs (couverture végétale, pluviométrie), comparez la situation actuelle avec les données historiques, terminez par choisir la cause principale.</p>
        <button className="btn-run" onClick={() => alert('Démarre degat')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse de la désertification par télédétection et comparaison des données temporelles. Page 112 du manuel CNP.</p>
      </div>
      <p>La désertification touche environ 30% du territoire tunisien, principalement dans le Sud-Ouest.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel pourcentage du territoire tunisien est touché par la désertification ? Reponse : environ 30%.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Dégatation</div>
      <p>Territoire, végétation, pluviométrie.</p>
    </div>
  ),
};

// Chapitre 11 : Forêt méditerranéenne
const chapitre11: Scene = {
  kicker: 'Géographie · Chapitre 11',
  title: 'Forêt méditerranéenne',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les forêts méditerranéennes. Le guide vous dit : "Notre mission : analyser l'état."</p>
        <p>Vous cartographiez les surfaces forestières, lisez les indicateurs de santé (couverture, essences), comparez l'état actuel avec les données historiques, terminez par proposer une action de conservation.</p>
        <button className="btn-run" onClick={() => alert('Démarre forêt')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Évaluation des forêts méditerranéennes par télédétection et indicateurs de santé. Page 123 du manuel CNP.</p>
      </div>
      <p>Les forêts méditerranéennes couvrent environ 6% du territoire tunisien, en régression depuis les années 1970.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel pourcentage du territoire tunisien est couvert par les forêts méditerranéennes ? Reponse : environ 6%.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Forêt méditerranéenne</div>
      <p>Forêt, couverture, régression.</p>
    </div>
  ),
};

// Chapitre 12 : Erosion des côtes
const chapitre12: Scene = {
  kicker: 'Géographie · Chapitre 12',
  title: 'Erosion des côtes',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez l'érosion côtière. Le guide vous dit : "Notre mission : cartographier l'érosion."</p>
        <p>Vous lisez les cartes d'érosion passée et actuelle, identifiez les zones recule, comparez deux périodes (années 1970 vs aujourd'hui), terminez par choisir la cause principale.</p>
        <button className="btn-run" onClick={() => alert('Démarre erosion')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Cartographie de l'érosion côtière par comparaison d'images anciennes et modernes. Page 134 du manuel CNP.</p>
      </div>
      <p>Le littoral tunisien recule en moyenne de 1 à 2 mètres par an sur certaines sections.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel est le recul moyen du littoral tunisien par an ? Reponse : 1 à 2 mètres.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Erosion côtière</div>
      <p>Littoral, recul, carte.</p>
    </div>
  ),
};

// Chapitre 13 : Milieu naturel et activités humaines
const chapitre13: Scene = {
  kicker: 'Géographie · Chapitre 13',
  title: 'Milieu naturel et activités humaines',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les interactions nature-humain. Le guide vous dit : "Notre mission : identifier l'impact."</p>
        <p>Vous examinez les cartes d'utilisation des sols, les activités économiques (agriculture, tourisme), comparez deux régions, terminez par choisir l'impact le plus significatif.</p>
        <button className="btn-run" onClick={() => alert('Démarre interaction')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse des interactions milieu naturel et activités humaines par comparaison spatiale. Page 145 du manuel CNP.</p>
      </div>
      <p>L'agriculture et le tourisme sont les activités humaines qui ont l'impact le plus significatif sur le milieu naturel tunisien.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles sont les activités humaines qui ont l'impact le plus significatif sur le milieu naturel ? Reponse : agriculture, tourisme.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Interaction nature-humain</div>
      <p>Agriculture, tourisme, impact.</p>
    </div>
  ),
};

// Chapitre 14 : Milieux montagneux
const chapitre14: Scene = {
  kicker: 'Géographie · Chapitre 14',
  title: 'Milieux montagneux',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez les montagnes. Le guide vous dit : "Notre mission : caractériser le milieu."</p>
        <p>Vous cartographiez l'altitude, le relief, les usages (pastoralisme, tourisme), comparez les massifs (Atlas, Dorsale), terminez par choisir le défi principal.</p>
        <button className="btn-run" onClick={() => alert('Démarre montagne')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Caractérisation des milieux montagneux par altitude, relief et usages du sol. Page 156 du manuel CNP.</p>
      </div>
      <p>Les massifs de l'Atlas et de la Dorsale tunisienne offrent des conditions climatiques et des usages différents.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les deux principaux massifs de Tunisie ? Reponse : Atlas et Dorsale.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Massifs</div>
      <p>Atlas, Dorsale, usages.</p>
    </div>
  ),
};

// Chapitre 15 : Activité pastorale
const chapitre15: Scene = {
  kicker: 'Géographie · Chapitre 15',
  title: 'Activité pastorale',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez l'élevage pastoral. Le guide vous dit : "Notre mission : identifier les transhumances."</p>
        <p>Vous cartographiez les zones d'élevage, les itinéraires de transhumance saisonniers, comparez les pratiques passées et présentes, terminez par choisir l'outil de gestion moderne.</p>
        <button className="btn-run" onClick={() => alert('Démarre pastoral')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse des systèmes pastoraux et des transhumances saisonnières par cartographie. Page 167 du manuel CNP.</p>
      </div>
      <p>La transhumance saisonnière en Tunisie concerne environ 15% des élevages, principalement ovins et caprins.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quel pourcentage des élevages tunisiens pratiquent la transhumance saisonnière ? Reponse : environ 15%.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Pastoralisme</div>
      <p>Élevage, transhumance, ovins.</p>
    </div>
  ),
};

// Chapitre 16 : Activité touristique
const chapitre16: Scene = {
  kicker: 'Géographie · Chapitre 16',
  title: 'Activité touristique',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez le tourisme. Le guide vous dit : "Notre mission : identifier les flux."</p>
        <p>Vous cartographiez les destinations touristiques, lisez les indicateurs de flux (nuitées, arrivées), comparez deux saisons, terminez par choisir la destination la plus attractive.</p>
        <button className="btn-run" onClick={() => alert('Démarre tourisme')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Analyse des flux touristiques par indicateurs (nuitées, arrivées) et comparaison saisonnière. Page 178 du manuel CNP.</p>
      </div>
      <p>La Tunisie accueille environ 8 millions de touristes par an, principalement sur la côte orientale et les sites historiques.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Combien de touristes la Tunisie accueille-t-elle annuellement approximativement ? Reponse : 8 millions.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Tourisme</div>
      <p>Touristes, côtes, historiques.</p>
    </div>
  ),
};

// Chapitre 17 : Activité industrielle
const chapitre17: Scene = {
  kicker: 'Géographie · Chapitre 17',
  title: 'Activité industrielle',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous explorez l'activité industrielle. Le guide vous dit : "Notre mission : identifier les zones."</p>
        <p>Vous cartographiez les zones industrielles, lisez les indicateurs (effectifs, production), comparez deux régions, terminez par choisir le secteur dominant.</p>
        <button className="btn-run" onClick={() => alert('Démarre industriel')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Methode géographique</span>
        <p>Cartographie de l'activité industrielle par effectifs et types de production. Page 178 du manuel CNP.</p>
      </div>
      <p>Le secteur industriel en Tunisie est concentré autour de Tunis, Sfax et Sousse, avec une spécialisation par branche.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quelles sont les trois villes industrielles principales de Tunisie ? Reponse : Tunis, Sfax, Sousse.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Activité industrielle</div>
      <p>Zones, production, spécialisation.</p>
    </div>
  ),
};

// Chapitre 18 : Synthèse finale
const chapitre18: Scene = {
  kicker: 'Géographie · Chapitre 18',
  title: 'Synthèse finale',
  dir: 'rtl',
  body: (
    <div dir="rtl">
      <div className="scene-marchee">
        <p>Vous effectuez la synthèse finale. Le guide vous dit : "Notre mission : retenir les points clés."</p>
        <p>Vous revisitez les thèmes majeurs (population, ressources, risques, activités), remplissez votre carnet de synthèse avec 5 points clés, terminez par valider vos apprentissages.</p>
        <button className="btn-run" onClick={() => alert('Démarre synthèse')}>
          Commencer
        </button>
      </div>
      <div className="callout">
        <span className="co-k">Synthèse</span>
        <p>Rappel des concepts majeurs du programme de géographie de 1ère année secondaire. Page 189 du manuel CNP.</p>
      </div>
      <p>Le programme de géographie de 1ère année secondaire couvre la population, les ressources, les risques naturels, les activités économiques et la synthèse des apprentissages.</p>
      <aside>
        <div className="ac-k">Question examen</div>
        <p>Quels sont les cinq concepts majeurs du programme de géographie de 1ère année secondaire ? Réponse : population, ressources, risques, activités, synthèse.</p>
      </aside>
    </div>
  ),
  aside: (
    <div className="aside-card" dir="rtl">
      <div className="ac-k">Synthèse</div>
      <p>Concepts, apprentissages, programme.</p>
    </div>
  ),
};

export default function GéographieLesson() {
  return (
    <div className="lesson" dir="rtl" lang="ar">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matières</Link>
        <span className="sep">/</span>
        <Link to="/matiere/geographie">Géographie</Link>
        <span className="sep">/</span>
        <span className="cur">Leçon</span>
      </nav>

      <header className="lesson-top">
        <div>
          <div className="kicker">Géographie · 1ère année secondaire</div>
          <h1>Tout le programme</h1>
        </div>
        <div className="lt-meta">
          <span className="lt-sub">18 chapitres · territoire et activité humaine</span>
        </div>
      </header>

      <StageRail
        stages={[{ k: 'épisode', label: 'Épisode' }, { k: 'recap', label: 'Rappel' }]}
        current="épisode"
        done={[]}
        onPick={() => {}}
      />

      <main className="lesson-main">
        <EpisodePlayer scenes={[chapitre1, chapitre2, chapitre3, chapitre4, chapitre5, chapitre6, chapitre7, chapitre8, chapitre9, chapitre10, chapitre11, chapitre12, chapitre13, chapitre14, chapitre15, chapitre16, chapitre17, chapitre18]} onFinish={() => console.log('Lesson finished')} finishLabel="Terminé" />
      </main>
    </div>
  );
}