import type { GlyphName } from '../components/Glyph';
import type { Tone } from '../lib/progress';

/* Official 1ère année secondaire program — chapter lists taken from the CNP books. */

export interface Chapter {
  n: number;
  title: string;
  ar?: boolean;
  flagship?: boolean;
  blurb?: string;
}

export interface Unit {
  title?: string;
  titleFr?: string;
  ar?: boolean;
  chapters: Chapter[];
}

export interface MethodStep {
  h: string;
  d: string;
  ar?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  nameAr?: string;
  tone: Tone;
  glyph: GlyphName;
  mediumLabel: string;
  mediumAr?: boolean;
  tagline: string;
  hasRag: boolean;
  bookTitle?: string;
  programNote?: string;
  methodNote?: string;
  ragNote?: string;
  units: Unit[];
  method: { title: string; steps: MethodStep[]; note: string };
  suggested: string[];
  suggestedAr?: boolean;
  chapterCount: number;
  lesson?: {
    id: string;
    title: string;
    ar?: boolean;
    summary: string;
    minutes: number;
  };
}

type Raw = Omit<Subject, 'chapterCount'>;
type Item = string | { t: string; flagship?: boolean; blurb?: string };

function mk(items: Item[], ar = false, start = 1): Chapter[] {
  return items.map((it, i) =>
    typeof it === 'string'
      ? { n: start + i, title: it, ar: ar || undefined }
      : { n: start + i, title: it.t, ar: ar || undefined, flagship: it.flagship, blurb: it.blurb },
  );
}

/* ---------- French / English medium subjects ---------- */

const scienceSubjects: Raw[] = [
  {
    id: 'maths',
    name: 'Mathématiques',
    nameAr: 'الرياضيات',
    tone: 'indigo',
    glyph: 'maths',
    mediumLabel: 'Enseignement en français',
    tagline: 'Comprendre au tableau blanc, voir la notion bouger, puis répondre à une question d\u2019examen.',
    hasRag: true,
    bookTitle: 'Mathématiques — 1ʳᵉ année secondaire',
    programNote: 'Les seize chapitres du programme officiel, dans l\u2019ordre du manuel.',
    units: [
      {
        titleFr: 'Géométrie',
        chapters: mk([
          'Angles',
          'Théorème de Thalès et sa réciproque',
          'Rapports trigonométriques d\u2019un angle aigu. Relations métriques',
          'Vecteurs et translations',
          'Somme de deux vecteurs – Vecteurs colinéaires',
          'Activités dans un repère',
          'Quart de tour',
          'Sections planes d\u2019un solide',
        ]),
      },
      {
        titleFr: 'Travaux numériques',
        chapters: mk(
          [
            'Activités numériques I',
            'Activités numériques II',
          ],
          false,
          9,
        ),
      },
      {
        titleFr: 'Travaux algébriques',
        chapters: mk(
          [
            'Activités algébriques',
            {
              t: 'Fonctions linéaires',
              flagship: true,
              blurb: 'La machine qui multiplie : comprendre f(x) = ax au tableau blanc, sans générer d\u2019exercices.',
            },
            'Équations et inéquations du 1ᵉʳ degré à une inconnue',
            'Fonctions affines',
            'Systèmes de deux équations à deux inconnues',
            'Exploitation de l\u2019information',
          ],
          false,
          11,
        ),
      },
    ],
    method: {
      title: 'Au tableau blanc, puis au crayon',
      steps: [
        { h: 'Comprendre avant de calculer', d: 'On explique la notion au tableau blanc : à quoi elle sert et ce qu\u2019elle veut dire.' },
        { h: 'Voir la notion bouger', d: 'On manipule un graphique ou un tableau pour voir ce qui change quand un nombre change.' },
        { h: 'Retenir quelques astuces', d: 'Des réflexes de calcul simples qui font gagner du temps le jour de l\u2019épreuve.' },
        { h: 'Répondre à une question d\u2019examen', d: 'Une seule question, corrigée pas à pas, avec le piège signalé.' },
      ],
      note: 'Pas de générateur d\u2019exercices : la leçon montre, explique, puis laisse l\u2019élève refaire la question d\u2019examen à son rythme. La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'Qu\u2019est-ce qu\u2019une fonction linéaire ?',
      'Résoudre 3x + 1 = 0',
      'Résoudre 2x − 5 = 3',
      'Quelle est l\u2019image de –3 par la fonction linéaire de coefficient 0,5 ?',
      'Comment calculer l\u2019antécédent de 5 par une fonction linéaire ?',
      'Augmentation de 12 % : quel est le coefficient ?',
    ],
    lesson: {
      id: 'maths',
      title: 'La machine qui multiplie',
      summary: 'Fonctions linéaires : une machine qui multiplie chaque nombre par le même coefficient. On la démonte au tableau blanc.',
      minutes: 5,
    },
  },

  {
    id: 'svt',
    name: 'Sciences de la vie et de la terre',
    nameAr: 'علوم الحياة والأرض',
    tone: 'olive',
    glyph: 'svt',
    mediumLabel: 'Enseignement en français',
    tagline: 'Observer, expérimenter, déduire. La démarche expérimentale telle que l\u2019examinateur la lit.',
    hasRag: true,
    bookTitle: 'Sciences de la vie et de la terre — 1ʳᵉ année secondaire',
    programNote: 'Les sept chapitres du programme officiel, regroupés en trois parties comme dans le manuel.',
    units: [
      {
        titleFr: 'Amélioration de la production végétale',
        chapters: mk([
          {
            t: 'Nutrition minérale',
            flagship: true,
            blurb: 'L\u2019expérience des cinq tubes, la démarche expérimentale et la phrase que l\u2019examinateur attend.',
          },
          'Nutrition carbonée',
          'Multiplication végétative',
        ]),
      },
      {
        titleFr: 'Microbes et santé',
        chapters: mk(['Diversité microbienne', 'Défense de l\u2019organisme'], false, 4),
      },
      {
        titleFr: 'Découverte et gestion de notre environnement géologique',
        chapters: mk(['Étude d\u2019un paysage local', 'Étude des roches locales'], false, 6),
      },
    ],
    method: {
      title: 'La démarche, dans l\u2019ordre que l\u2019examinateur attend',
      steps: [
        { h: 'Observer', d: 'On décrit le fait de départ, sans l\u2019expliquer : ce que l\u2019on voit.' },
        { h: 'Poser le problème', d: 'Une question claire, sous forme interrogative.' },
        { h: 'Formuler des hypothèses', d: 'Des réponses possibles, annoncées comme des suppositions.' },
        { h: 'Expérimenter', d: 'Un seul facteur change à la fois ; on note les résultats.' },
        { h: 'Interpréter et conclure', d: 'On déduit des résultats, puis on répond au problème.' },
      ],
      note: 'À l\u2019épreuve, chaque phrase dit ce qu\u2019on observe, puis ce qu\u2019on en déduit. On ne devine pas : on déduit des résultats. La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'Quelle est la zone d\u2019absorption de l\u2019eau chez la plante ?',
      'Qu\u2019est-ce que l\u2019osmose ?',
      'Comment montrer que la zone pilifère absorbe l\u2019eau ?',
      'Quel est le rôle des poils absorbants ?',
    ],
    lesson: {
      id: 'svt',
      title: 'La plante boit',
      summary: 'Nutrition minérale : cinq tubes, une seule baisse de niveau d\u2019eau. On apprend à écrire la réponse que l\u2019examinateur attend.',
      minutes: 6,
    },
  },

  {
    id: 'physique',
    name: 'Physique',
    nameAr: 'الفيزياء',
    tone: 'sea',
    glyph: 'physique',
    mediumLabel: 'Enseignement en français',
    tagline: 'Décrire un phénomène, nommer les grandeurs, puis écrire la relation qui l\u2019explique.',
    hasRag: true,
    bookTitle: 'Physique — 1ʳᵉ année secondaire',
    programNote: 'Les dix-sept activités du programme officiel, dans l\u2019ordre du manuel.',
    units: [
      {
        titleFr: 'Électricité',
        chapters: mk([
          'Le phénomène d\u2019électrisation',
          'Le circuit électrique',
          'L\u2019intensité du courant électrique',
          'La tension électrique',
          'Le dipôle résistor',
        ]),
      },
      {
        titleFr: 'La matière',
        chapters: mk(
          [
            'Les états physiques de la matière',
            'Quelques propriétés de la matière',
            'La masse',
            'Les changements d\u2019état physique d\u2019un corps pur',
          ],
          false,
          6,
        ),
      },
      {
        titleFr: 'Mécanique',
        chapters: mk(
          ['Le mouvement', 'Les actions mécaniques', 'Forces et équilibre', 'Forces et pression', 'Énergie et contrôle'],
          false,
          10,
        ),
      },
      {
        titleFr: 'La Terre et l\u2019univers',
        chapters: mk(['La Terre et l\u2019univers', 'La lumière et sa propagation', 'Spectre de lumière et vision'], false, 15),
      },
    ],
    method: {
      title: 'Décrire, puis expliquer',
      steps: [
        { h: 'Lire le document', d: 'Schéma, tableau ou graphique : on dit d\u2019abord ce qu\u2019il montre.' },
        { h: 'Nommer les grandeurs', d: 'Chaque grandeur avec son symbole et son unité (A, V, Ω, g, N).' },
        { h: 'Écrire la relation', d: 'La loi du cours, écrite avant tout calcul.' },
        { h: 'Calculer et conclure', d: 'On remplace, on calcule, puis on répond par une phrase avec l\u2019unité.' },
      ],
      note: 'Une réponse sans unité ou sans phrase de conclusion perd des points. La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'Qu\u2019est-ce que l\u2019électrisation ?',
      'Les deux types de charges électriques',
      'Quelles sont les lois de l\u2019intensité du courant électrique ?',
      'Quels sont les changements d\u2019état d\u2019un corps pur ?',
    ],
  },

  {
    id: 'chimie',
    name: 'Chimie',
    nameAr: 'الكيمياء',
    tone: 'plum',
    glyph: 'chimie',
    mediumLabel: 'Enseignement en français',
    tagline: 'De l\u2019observation à l\u2019équation : nommer les espèces, écrire, équilibrer, vérifier.',
    hasRag: true,
    bookTitle: 'Chimie — 1ʳᵉ année secondaire',
    programNote: 'Les neuf chapitres du programme officiel, en quatre parties.',
    units: [
      {
        titleFr: 'La matière',
        chapters: mk([
          'Constitution de la matière',
          'Structure de la matière (microscopique)',
          'Structure de la matière (macroscopique)',
        ]),
      },
      {
        titleFr: 'Les solutions',
        chapters: mk(['La dissolution', 'Concentration d\u2019une solution – Solubilité'], false, 4),
      },
      {
        titleFr: 'Réaction chimique',
        chapters: mk(['Notion de réaction chimique', 'Étude qualitative', 'Étude quantitative'], false, 6),
      },
      {
        titleFr: 'Chimie organique',
        chapters: mk(['Les hydrocarbures'], false, 9),
      },
    ],
    method: {
      title: 'De l\u2019observation à l\u2019équation',
      steps: [
        { h: 'Observer le phénomène', d: 'Couleur, gaz, précipité, dépôt : ce qui change avant et après.' },
        { h: 'Nommer les espèces', d: 'Réactifs et produits, avec leur formule.' },
        { h: 'Écrire l\u2019équation', d: 'On écrit l\u2019équation, puis on l\u2019équilibre.' },
        { h: 'Vérifier', d: 'Autant d\u2019atomes de chaque côté, puis on conclut.' },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'Qu\u2019est-ce qu\u2019une solution ?',
      'Qu\u2019est-ce que la solubilité ?',
      'Qu\u2019est-ce qu\u2019une réaction chimique ?',
      'Qu\u2019est-ce qu\u2019un hydrocarbure ?',
    ],
  },

  {
    id: 'francais',
    name: 'Français',
    nameAr: 'الفرنسية',
    tone: 'terra',
    glyph: 'francais',
    mediumLabel: 'Langue d\u2019enseignement',
    tagline: 'Lire un texte, repérer les procédés, puis écrire une réponse qui tient debout.',
    hasRag: true,
    bookTitle: 'Français — 1ʳᵉ année secondaire',
    programNote: 'Les sept modules du manuel officiel.',
    units: [
      {
        chapters: mk([
          'Module 1 · Rencontres',
          'Module 2 · Scènes de la vie en France',
          'Module 3 · Jeunesse sans frontières',
          'Module 4 · La société de consommation',
          'Module 5 · Sauvons la planète Terre',
          'Module 6 · Récits et nouvelles',
          'Module 7 · Progrès et bonheur',
        ]),
      },
    ],
    method: {
      title: 'Lire, analyser, rédiger',
      steps: [
        { h: 'Lire le texte entier', d: 'Une première lecture pour comprendre l\u2019histoire et le ton.' },
        { h: 'Repérer le genre', d: 'Récit, description, dialogue, fable, texte argumentatif.' },
        { h: 'Relever avec des citations', d: 'Chaque remarque s\u2019appuie sur une phrase du texte, entre guillemets.' },
        { h: 'Rédiger en phrases complètes', d: 'On nomme le procédé, on le cite, on explique ce qu\u2019il produit.' },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'Quels sont les temps du récit ?',
      'Qu\u2019est-ce qu\u2019un passage descriptif ?',
      'Quelle est la structure de la fable ?',
      'Quels sont les temps du discours argumentatif ?',
    ],
  },

  {
    id: 'anglais',
    name: 'Anglais',
    nameAr: 'الإنجليزية',
    tone: 'sea',
    glyph: 'anglais',
    mediumLabel: 'Langue vivante 1',
    tagline: 'Perform through English : lire, comprendre le message, puis écrire et parler.',
    hasRag: true,
    bookTitle: 'Perform Through English — First Year Secondary Education',
    programNote: 'Les trente-cinq leçons du manuel officiel, dans l\u2019ordre du livre.',
    units: [
      {
        titleFr: 'Units 1–11 · Self, school and family',
        chapters: mk([
          'Getting to know each other',
          'We\u2019ve made it to the top',
          'Queen of Soul',
          'Everything to pay for',
          'It\u2019s all in the preparation',
          'Self evaluation',
          'I still get pocket money',
          'Are we all intelligent?',
          'Who was the man?',
          'Education',
          'What\u2019s your friendship style?',
        ]),
      },
      {
        titleFr: 'Units 12–22 · Relationships and daily life',
        chapters: mk(
          [
            'Love boat',
            'A diary',
            'Are neighbours necessary?',
            'John Grisham',
            'How to review your lessons',
            'Tips to keep your blood healthy',
            'Will you surf the Internet?',
            'A friend I could never forget',
            'House and home',
            'Languages',
            'Family matters',
          ],
          false,
          12,
        ),
      },
      {
        titleFr: 'Units 23–35 · The world around us',
        chapters: mk(
          [
            'Health matters',
            'Job hunting',
            'Human Rights',
            'Me and R\u2019kid',
            'Would you like to be an au pair?',
            'About teachers',
            'A narrow escape',
            'Can an animal save someone\u2019s life?',
            'Holidays and tourism',
            'Talking about music',
            'The environment does matter',
            'Social problems',
            'Education matters',
          ],
          false,
          23,
        ),
      },
    ],
    method: {
      title: 'Read, then show what you understood',
      steps: [
        { h: 'Lire le titre et les questions', d: 'Ils annoncent le sujet du texte et le type de réponse attendu.' },
        { h: 'Repérer les mots-clés', d: 'On souligne les mots qui reviennent et les mots de liaison (but, however, because).' },
        { h: 'Répondre par une phrase complète', d: 'On reprend les mots de la question, sans recopier tout le texte.' },
        { h: 'Relire sa phrase', d: 'Temps, sujet, verbe, accord : la grammaire compte autant que l\u2019idée.' },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'What is blood donation?',
      'How to review your lessons?',
      'What is the passive voice?',
      'What are social problems?',
    ],
  },

  {
    id: 'technologie',
    name: 'Technologie',
    nameAr: 'التكنولوجيا',
    tone: 'saffron',
    glyph: 'technologie',
    mediumLabel: 'Enseignement en français',
    tagline: 'Analyser un système, lire un dessin, puis fabriquer et vérifier.',
    hasRag: true,
    bookTitle: 'Technologie — Manuel d\u2019activités',
    programNote: 'Les treize chapitres du programme officiel, dont deux projets de fin d\u2019année.',
    units: [
      {
        titleFr: 'Analyser et dessiner',
        chapters: mk([
          'Analyse fonctionnelle d\u2019un système technique',
          'Lecture d\u2019un dessin d\u2019ensemble',
          'Graphe de montage et graphe de démontage',
          'Dessin de définition',
          'Dessin assisté par ordinateur (DAO)',
        ]),
      },
      {
        titleFr: 'Mécanique et énergie',
        chapters: mk(
          [
            'Liaisons mécaniques',
            'Systèmes combinatoires',
            'Transmission de puissance',
            'Matériaux utilisés',
            'Énergies renouvelables',
            'Convertisseurs statiques d\u2019énergie électrique',
          ],
          false,
          6,
        ),
      },
      {
        titleFr: 'Projets',
        chapters: mk(['Projet 1 : Robot suiveur de ligne et éviteur d\u2019obstacles', 'Projet 2 : Lampe connectée'], false, 12),
      },
    ],
    method: {
      title: 'Analyser, puis fabriquer',
      steps: [
        { h: 'Lire le dessin', d: 'Repérer les pièces, les liaisons et le nom de chaque élément.' },
        { h: 'Comprendre le fonctionnement', d: 'Fonction globale, fonctions techniques, graphe ou chaîne d\u2019énergie.' },
        { h: 'Réaliser ou simuler', d: 'On assemble, on câble ou on dessine à l\u2019ordinateur.' },
        { h: 'Vérifier et corriger', d: 'Essai, mesure, puis correction du montage ou du dessin.' },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'Qu\u2019est-ce que l\u2019analyse fonctionnelle ?',
      'Qu\u2019est ce qu\u2019un dessin d\u2019ensemble ?',
      'Qu\u2019est-ce qu\u2019une liaison mécanique ?',
      'Qu\u2019est-ce que la transmission de puissance ?',
    ],
  },
];

/* ---------- Arabic medium subjects ---------- */

const arabicSubjects: Raw[] = [
  {
    id: 'arabe',
    name: 'Arabe',
    nameAr: 'اللغة العربية',
    tone: 'plum',
    glyph: 'arabe',
    mediumLabel: 'Enseignement en arabe',
    mediumAr: true,
    tagline: 'آفاق أدبية : نقرأ النص، نكتشف جماله، ثم نكتب.',
    hasRag: true,
    bookTitle: 'آفاق أدبية — اللغة العربية للسنة الأولى ثانوي',
    programNote: 'وحدات الكتاب الرسمي « آفاق أدبية » ونصوصها، كما وردت في فهرس الكتاب.',
    suggestedAr: true,
    units: [
      {
        title: 'وحدات الكتاب',
        ar: true,
        chapters: mk(
          [
            {
              t: 'وحدة: حكايات ومغامرات',
              blurb: 'نصوص: العجوز والبحر، السندباد، إرادة الحياة، يوم اليرموك، الرهان، كان فوزا صعبا…',
            },
            {
              t: 'وحدة: بين الهزل والجد',
              blurb: 'نصوص: المقامة القردية، المقامة الفوشيكية، طرنرنو، اللعب الجد، المتشائل، الشيخ وضيفه…',
            },
            {
              t: 'وحدة: الأقصوصة',
              blurb: 'القصة القصيرة: العيد في الأرض، كاس المستشفى، خطوط الوهم، الطائرات تقصف، وليمة خاصة جدا…',
            },
            { t: 'ورقات لغوية', blurb: 'تمارين لغوية وتراكيب في آخر الكتاب.' },
          ],
          true,
        ),
      },
    ],
    method: {
      title: 'أقرأ النص، ثم أكتب',
      steps: [
        { h: 'أقرأ النص كاملا', d: 'قراءة أولى للفهم العام، ثم قراءة ثانية أدقق فيها.', ar: true },
        { h: 'أحدد نوع النص وموضوعه', d: 'حكاية، قصيدة، مقالة، مقامة… ولكل نوع خصائصه.', ar: true },
        { h: 'أستخرج الشواهد', d: 'كل جواب يسند إلى عبارة من النص أو صورة بلاغية محددة.', ar: true },
        { h: 'أكتب جوابي في فقرة منظمة', d: 'جملة تامة، روابط واضحة، ورأي معلل.', ar: true },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'ما هي خصائص القصة القصيرة؟',
      'ما هو النص الحجاجي؟',
      'ما هي وظيفة السرد؟',
      'ما هي خصائص المقامة؟',
    ],
  },

  {
    id: 'histoire',
    name: 'Histoire',
    nameAr: 'التاريخ',
    tone: 'terra',
    glyph: 'histoire',
    mediumLabel: 'Enseignement en arabe',
    mediumAr: true,
    tagline: 'من الوثيقة إلى الفقرة: كيف تقرأ التاريخ وتكتب جوابك كما ينتظره الأستاذ.',
    hasRag: true,
    bookTitle: 'التاريخ — السنة الأولى ثانوي',
    programNote: 'دروس البرنامج الرسمي موزعة على أربعة محاور، كما وردت في الكتاب المدرسي.',
    suggestedAr: true,
    units: [
      {
        title: 'قرطاج قطب حضاري في المتوسط من القرن الخامس ق.م إلى القرن الخامس الميلادي',
        ar: true,
        chapters: mk(
          [
            'قرطاج البونية وإشعاعها في المتوسط: الخصوصيات الحضارية (المؤسسات السياسية والديانة)',
            'قرطاج البونية وإشعاعها في المتوسط: الميناء والتوسع التجاري',
            'قرطاج البونية وإشعاعها في المتوسط: موسوعة ماغون',
            {
              t: 'عبقرية حنبعل',
              flagship: true,
              blurb: 'من الظرفية إلى تراسيمانوس: كيف بنى حنبعل عبقرية حربية؟',
            },
            'قرطاج وإسهاماتها في الحضارة الرومانية: الازدهار العمراني',
            'قرطاج وإسهاماتها في الحضارة الرومانية: الازدهار الاقتصادي: الفلاحة',
            'قرطاج وإسهاماتها في الحضارة الرومانية: أبوليوس',
            'قرطاج وإسهاماتها في الحضارة الرومانية: القديس أوغسطينوس',
          ],
          true,
        ),
      },
      {
        title: 'القيروان ودورها في نشر الحضارة العربية الإسلامية',
        ar: true,
        chapters: mk(
          [
            'القيروان قاعدة الانتشار العربي الإسلامي في بلاد المغرب والأندلس',
            'الدور الاقتصادي للقيروان: أهمية النشاط التجاري',
            'خصائص العمارة القيروانية',
            'الإشعاع الفكري للقيروان',
          ],
          true,
          9,
        ),
      },
      {
        title: 'تونس في العهد الحفصي: مركز إشعاع ثقافي',
        ar: true,
        chapters: mk(['عمارة مدينة تونس', 'عبد الرحمان بن خلدون'], true, 13),
      },
      {
        title: 'تونس في العصر الحديث والمعاصر',
        ar: true,
        chapters: mk(
          ['التجربة التونسية في مقاومة الاستعمار الفرنسي', 'بناء الدولة العصرية وتحديث المجتمع (1956–1987)'],
          true,
          15,
        ),
      },
    ],
    method: {
      title: 'من الوثيقة إلى الفقرة',
      steps: [
        { h: 'أقرأ الوثائق وأحدد طبيعتها', d: 'نص، خريطة، جدول، صورة… مع ذكر المصدر والتاريخ.', ar: true },
        { h: 'أستخرج المعطيات', d: 'أجيب عن التعليمات بمعطيات من الوثائق لا من الذاكرة.', ar: true },
        { h: 'أصنف وأفسر', d: 'أربط الحدث بأسبابه ونتائجه، وأقارن بين المعطيات.', ar: true },
        { h: 'أكتب الفقرة', d: 'مقدمة تطرح الإشكال، عرض بمعطيات مرتبة، خاتمة تجيب عنه.', ar: true },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'ما هي خصال حنبعل؟',
      'لماذا عبر حنبعل جبال الألب؟',
      'ما هي أسباب الحرب البونية الأولى؟',
      'كيف ازدهرت الفلاحة في إفريقيا الرومانية؟',
    ],
    lesson: {
      id: 'histoire',
      title: 'عبقرية حنبعل',
      ar: true,
      summary: 'من هزيمة قرطاج الأولى إلى عبور جبال الألب: قصة قائد، وخريطة طريق نحو فقرة إنشائية ناجحة.',
      minutes: 6,
    },
  },

  {
    id: 'geographie',
    name: 'Géographie',
    nameAr: 'الجغرافيا',
    tone: 'sea',
    glyph: 'geographie',
    mediumLabel: 'Enseignement en arabe',
    mediumAr: true,
    tagline: 'أقرأ الخريطة والوثيقة، أفسر، ثم أستنتج.',
    hasRag: true,
    bookTitle: 'الجغرافيا — السنة الأولى ثانوي',
    programNote: 'وحدات الكتاب الرسمي ودروسه، كما وردت في الفهرس.',
    suggestedAr: true,
    units: [
      {
        title: 'الإنسان يعمر الأرض',
        ar: true,
        chapters: mk(
          [
            'التوزع الجغرافي للسكان',
            'الحركة الديمغرافية للسكان',
            'الحراكية المجالية للسكان',
            'الانفجار الحضري',
            'تركيبة المدينة',
            'دراسة حالة القاهرة',
          ],
          true,
        ),
      },
      {
        title: 'الإنسان يستثمر الموارد الطبيعية',
        ar: true,
        chapters: mk(
          [
            'الموارد المائية',
            'الموارد المائية وتوزعها الجغرافي',
            'تعبئة المياه',
            'رهانات الماء',
            'الموارد النفطية: الإنتاج والاستهلاك والمبادلات',
            'رهانات النفط',
          ],
          true,
          7,
        ),
      },
      {
        title: 'الإنسان والأوساط الطبيعية',
        ar: true,
        chapters: mk(
          [
            'الإنسان والوسط الطبيعي',
            'من المخاطر إلى الكوارث: الزلازل والبراكين',
            'من المخاطر إلى الكوارث: الفيضانات',
            'تدهور الأوساط الطبيعية: مثال التصحر',
            'تدهور الأوساط الطبيعية: مثال تدهور الغابة المتوسطية',
            'تدهور الأوساط الطبيعية: تعرية السواحل',
          ],
          true,
          13,
        ),
      },
    ],
    method: {
      title: 'أقرأ الوثيقة وأفسر',
      steps: [
        { h: 'أحدد الموقع والامتداد', d: 'على الخريطة: القارات، خطوط الطول والعرض، الحدود.', ar: true },
        { h: 'أستخرج المعطيات', d: 'من الجدول أو المبيان أو الخريطة، بالأرقام.', ar: true },
        { h: 'أفسر بالعوامل', d: 'طبيعية، اقتصادية، اجتماعية… وأربطها بالمعطيات.', ar: true },
        { h: 'أستنتج في فقرة', d: 'جواب واضح عن الإشكال المطروح في الوضعية.', ar: true },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'ما هو الانفجار الحضري؟',
      'ما هي الموارد المائية؟',
      'ما هي رهانات الماء؟',
      'كيف يتوزع السكان في العالم؟',
    ],
  },

  {
    id: 'civique',
    name: 'Éducation civique',
    nameAr: 'التربية المدنية',
    tone: 'olive',
    glyph: 'civique',
    mediumLabel: 'Enseignement en arabe',
    mediumAr: true,
    tagline: 'من الوضعية إلى الاستنتاج: مواطن يعرف حقوقه وواجباته ويفكر بنفسه.',
    hasRag: true,
    bookTitle: 'التربية المدنية — السنة الأولى ثانوي',
    programNote: 'محاور الكتاب الرسمي وموضوعاته، كما وردت في المحتويات.',
    suggestedAr: true,
    units: [
      {
        title: 'المواطن في محيطه الاجتماعي والسياسي',
        ar: true,
        chapters: mk(
          [
            'مكونات المحيط الاجتماعي والسياسي',
            'الفرد وحق الاختلاف',
            'دور المواطن في مؤسسات المجتمع',
            'حصة تأليفية إدماجية',
          ],
          true,
        ),
      },
      {
        title: 'المواطن وتنظيم الحكم',
        ar: true,
        chapters: mk(
          [
            'مكانة الفرد في أنظمة الحكم',
            'دور المواطن في أنظمة الحكم الديمقراطي',
            'النظام السياسي التونسي',
            'حصة تأليفية إدماجية',
          ],
          true,
          5,
        ),
      },
      {
        title: 'المواطن والممارسة التعددية',
        ar: true,
        chapters: mk(
          [
            'المواطن والتعددية الاجتماعية والسياسية',
            'التعددية عامل تنمية',
            'حصة تأليفية إدماجية',
          ],
          true,
          9,
        ),
      },
      {
        title: 'الممارسة الثقافية ودورها في تنمية الوعي الاجتماعي',
        ar: true,
        chapters: mk(['التربية والتعليم', 'الثقافة', 'الإعلام', 'حصة تأليفية إدماجية'], true, 12),
      },
    ],
    method: {
      title: 'من الوضعية إلى الاستنتاج',
      steps: [
        { h: 'أقرأ الوضعية وأحدد الإشكال', d: 'ما المشكلة المطروحة؟ وما علاقتها بمحيطي؟', ar: true },
        { h: 'أستثمر النصوص والوثائق', d: 'أستخرج المعطيات والأفكار التي تساعد على الفهم.', ar: true },
        { h: 'أبني استنتاجا', d: 'أجمع الأفكار في خلاصة منظمة بلغتي.', ar: true },
        { h: 'أعبر عن موقف معلل', d: 'رأي مسند بحجة أو مثال من الحياة اليومية.', ar: true },
      ],
      note: 'La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'ما هي مكونات المحيط الاجتماعي والسياسي؟',
      'ما هو دور المواطن في مؤسسات المجتمع؟',
      'ما هي التعددية؟',
      'ما هو دور الإعلام؟',
    ],
  },

  {
    id: 'pensee',
    name: 'Pensée islamique',
    nameAr: 'التفكير الإسلامي',
    tone: 'indigo',
    glyph: 'pensee',
    mediumLabel: 'Enseignement en arabe',
    mediumAr: true,
    tagline: 'أفهم النص، أستخرج دلالاته، وأوظف ما تعلمت في حياتي.',
    hasRag: true,
    bookTitle: 'التفكير الإسلامي — السنة الأولى ثانوي',
    programNote: 'يعرض الكتاب ثلاثة مجالات كبرى، ويضم كل مجال عدة دروس. نذكر المجالات وعناوين دروس متحققة من الكتاب.',
    ragNote: 'Le Bibliothécaire répète seulement ce que dit le manuel scolaire. Il ne donne ni avis religieux ni fatwa.',
    suggestedAr: true,
    units: [
      {
        title: 'مجالات الكتاب',
        ar: true,
        chapters: mk(
          [
            {
              t: 'الإنسان والتوحيد',
              blurb: 'من دروسه: تلازم أركان العقيدة، الإيمان عقيدة وممارسة، الإيمان حسن المعاملة، تكامل العقل والنقل في إثبات حقيقة الغيب.',
            },
            {
              t: 'الإنسان والوحي',
              blurb: 'نصوص الوحي ودلالتها في حياة الإنسان: القرآن الكريم ومنهج التعامل معه.',
            },
            {
              t: 'الإنسان والمجتمع',
              blurb: 'علاقة الإنسان بغيره: الأسرة، الجار، المجتمع، والمسؤولية المشتركة.',
            },
          ],
          true,
        ),
      },
    ],
    method: {
      title: 'أفهم النص وأستثمره',
      steps: [
        { h: 'أتأمل النص', d: 'آية أو حديث أو نص: أقرأه بهدوء وأفهم معناه العام.', ar: true },
        { h: 'أستخرج الدلالات', d: 'أحدد الأفكار الأساسية والقيم التي يدعو إليها النص.', ar: true },
        { h: 'أوظف في وضعية', d: 'أربط ما فهمت بموقف من الحياة اليومية.', ar: true },
        { h: 'ألتزم بأمانة النقل', d: 'أنقل النص كما ورد، وأفرق بين كلام الله وكلام البشر.', ar: true },
      ],
      note: 'Le Bibliothécaire cite le manuel seulement : il ne donne pas d’avis religieux. La fiche méthode est à valider par les enseignants.',
    },
    suggested: [
      'ما هو تلازم أركان العقيدة؟',
      'ما هو الإيمان عقيدة وممارسة؟',
      'ما هي خصائص العقيدة الإسلامية؟',
      'ما هو الإيمان حسن المعاملة؟',
    ],
  },
];

/* ---------- Informatique (no CNP book) ---------- */

const itSubject: Raw = {
  id: 'it',
  name: 'Informatique',
  nameAr: 'الإعلامية',
  tone: 'sea',
  glyph: 'it',
  mediumLabel: 'Enseignement en français',
  tagline: 'On apprend en construisant : un programme court, la tortue se déplace, on observe, on corrige.',
  hasRag: false,
  ragNote:
    "L'informatique n'a pas de manuel CNP en 1ʳᵉ année. Le Bibliothécaire ne peut donc rien citer pour cette matière : il ne répond que s'il a un livre.",
  programNote:
    "Le programme d'informatique de 1ʳᵉ année (2018) s'organise autour de l'algorithmique et de Python, de la robotique, d'Internet et des objets 3D. La leçon d'essai couvre la programmation avec la tortue. Il n'existe pas de manuel CNP pour cette matière.",
  units: [
    {
      titleFr: 'Programmer',
      chapters: mk([
        'Initiation à l’algorithmique et au langage Python',
        {
          t: 'Dessiner avec la tortue',
          flagship: true,
          blurb: 'La tortue de Sidi Bou : quatre missions et un défi, avec un vrai interpréteur dans la page.',
        },
        'Variables, conditions et boucles',
      ]),
    },
    {
      titleFr: 'Robots et Internet',
      chapters: mk(['Découverte de la robotique', 'Internet et les services en ligne'], false, 4),
    },
    {
      titleFr: 'Objets 3D',
      chapters: mk(['Création d’objets 3D'], false, 6),
    },
  ],
  method: {
    title: 'On apprend en construisant',
    steps: [
      { h: 'Lire la mission', d: 'Quel dessin ou quel comportement la tortue doit-elle obtenir ?' },
      { h: 'Écrire un programme court', d: 'Une commande par ligne, puis on lance.' },
      { h: 'Lancer et observer', d: 'La tortue montre tout de suite ce que fait le programme.' },
      { h: 'Corriger', d: 'On lit le message d’erreur, on change une ligne, on relance.' },
    ],
    note: 'L’erreur fait partie du cours : elle donne une information, elle ne sanctionne pas. La fiche méthode est à valider par les enseignants.',
  },
  suggested: [],
  lesson: {
    id: 'it',
    title: 'La tortue de Sidi Bou',
    summary: 'Quatre missions et un défi pour apprendre à programmer : la tortue dessine ce que ton code lui demande.',
    minutes: 6,
  },
};

/* ---------- Exports ---------- */

const byId = (id: string): Raw => scienceSubjects.find((s) => s.id === id)!;
const all: Raw[] = [
  byId('maths'),
  byId('svt'),
  byId('physique'),
  byId('chimie'),
  byId('francais'),
  byId('anglais'),
  arabicSubjects[0],
  arabicSubjects[1],
  arabicSubjects[2],
  arabicSubjects[3],
  byId('technologie'),
  itSubject,
];

export const subjects: Subject[] = all.map((s) => ({
  ...s,
  chapterCount: s.units.reduce((n, u) => n + u.chapters.length, 0),
}));

export function getSubject(id?: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function allChapters(s: Subject): Chapter[] {
  return s.units.flatMap((u) => u.chapters);
}
