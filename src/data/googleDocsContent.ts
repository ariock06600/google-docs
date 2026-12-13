export type ScreenZone = {
  id: string;
  number: number;
  title: string;
  shortLabel: string;
  summary: string;
  explanation: string;
  schoolExample: string;
  tip: string;
  shortcut?: string;
  box: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
};

export type MenuItemDoc = {
  id: string;
  label: string;
  shortcut?: string;
  isGreyedNote?: string;
  explanation: string;
  schoolExample: string;
  essentialCm2?: boolean;
  band: {
    top: string;
    height: string;
  };
};

export type MenuSection = {
  id: 'fichier' | 'edition' | 'affichage' | 'insertion' | 'format' | 'outils';
  name: string;
  tagline: string;
  intro: string;
  imageSrc: string;
  aspectRatio: string;
  rowLeft: string;
  rowRight: string;
  items: MenuItemDoc[];
};

export type ToolbarItemDoc = {
  id: string;
  name: string;
  category: 'historique' | 'texte' | 'insertion' | 'paragraphe';
  essentialCm2?: boolean;
  symbol: string;
  shortcut?: string;
  explanation: string;
  schoolExample: string;
  previewEffect:
    | 'none'
    | 'undo'
    | 'font-arial'
    | 'size-large'
    | 'bold'
    | 'italic'
    | 'underline'
    | 'color-blue'
    | 'highlight'
    | 'align-center'
    | 'bullets'
    | 'numbers'
    | 'clear';
  box: {
    left: string;
    width: string;
  };
};

export type QuizQuestion = {
  id: string;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  screenshotHint: string;
  imageSrc: string;
};

export const SCREEN_ZONES: ScreenZone[] = [
  {
    id: 'titre',
    number: 1,
    title: 'Le titre du document',
    shortLabel: 'Titre',
    summary: 'Pour donner un nom précis à ton devoir ou ton exposé.',
    explanation:
      'Quand tu ouvres un nouveau fichier, il s’appelle « Document sans titre ». Clique dessus pour écrire un vrai nom et le retrouver facilement.',
    schoolExample:
      'Écris « Exposé Volcans - Léa CM2 » pour que ta maîtresse ou ton maître reconnaisse ton travail.',
    tip: 'Donne un titre dès le début, avant même de taper ton texte.',
    box: { left: '2.7%', top: '0.8%', width: '11.4%', height: '3.4%' },
  },
  {
    id: 'menus',
    number: 2,
    title: 'La barre des menus',
    shortLabel: 'Menus',
    summary: 'Les grands tiroirs qui rangent toutes les commandes.',
    explanation:
      'Fichier, Édition, Affichage, Insertion, Format, Outils… Chaque mot ouvre un menu avec les actions possibles.',
    schoolExample:
      'Tu veux ajouter une photo dans ton exposé ? Ouvre le tiroir « Insertion ».',
    tip: 'Si un outil te manque, il est presque toujours rangé dans un de ces menus.',
    box: { left: '2.7%', top: '4.1%', width: '30.2%', height: '2.9%' },
  },
  {
    id: 'toolbar',
    number: 3,
    title: "La barre d'outils",
    shortLabel: "Barre d'outils",
    summary: 'Les boutons rapides pour mettre ton texte en forme.',
    explanation:
      'Elle rassemble les icônes utiles au quotidien : annuler, taille des lettres, gras, couleur ou alignement.',
    schoolExample:
      'Pour recopier une poésie, mets le titre en Gras (B) et centre-le.',
    tip: 'Passe la souris sur une icône sans cliquer pour lire son nom.',
    box: { left: '0.9%', top: '7.4%', width: '86.2%', height: '4.4%' },
  },
  {
    id: 'regle',
    number: 4,
    title: 'La règle graduée',
    shortLabel: 'Règle',
    summary: 'Elle mesure ta page en centimètres, comme ta règle en classe.',
    explanation:
      'La règle affiche les centimètres en haut. Les parties grises montrent les marges où l’on n’écrit pas.',
    schoolExample:
      'La zone d’écriture mesure environ 16 cm de large, comme une vraie feuille A4.',
    tip: 'Si elle disparaît, réactive-la dans « Affichage → Afficher la règle ».',
    box: { left: '28.1%', top: '12.0%', width: '42.0%', height: '2.5%' },
  },
  {
    id: 'onglets',
    number: 5,
    title: 'Les onglets du document',
    shortLabel: 'Onglets',
    summary: 'Comme les intercalaires d’un classeur scolaire.',
    explanation:
      'Sur la gauche, ce panneau permet de ranger un grand exposé en plusieurs parties dans un même fichier.',
    schoolExample:
      'Crée un « Onglet 1 : Le système solaire » et un « Onglet 2 : Les planètes ».',
    tip: 'Les titres de ta page apparaissent ici pour naviguer en un clic.',
    shortcut: 'Maj + F11',
    box: { left: '1.1%', top: '15.4%', width: '14.2%', height: '20.8%' },
  },
  {
    id: 'feuille',
    number: 6,
    title: 'La feuille blanche',
    shortLabel: 'Feuille',
    summary: 'Ton espace d’écriture au centre de l’écran.',
    explanation:
      'La petite barre qui clignote (le curseur) indique exactement où la prochaine lettre va s’écrire.',
    schoolExample:
      'Clique sur la feuille blanche et commence à taper ta rédaction au clavier.',
    tip: 'Google Docs enregistre tout seul sur Internet : tu ne perds pas ton texte.',
    box: { left: '28.1%', top: '15.5%', width: '42.0%', height: '67.5%' },
  },
  {
    id: 'partager',
    number: 7,
    title: 'Le bouton Partager',
    shortLabel: 'Partager',
    summary: 'Pour envoyer ton devoir ou travailler à plusieurs.',
    explanation:
      'Ce bouton bleu invite un camarade ou ton enseignant à lire ou corriger ton document.',
    schoolExample:
      'Pour un exposé en binôme, vous pouvez écrire sur la même feuille en même temps.',
    tip: 'Demande toujours l’accord d’un adulte avant de partager un fichier.',
    box: { left: '78.2%', top: '1.1%', width: '7.5%', height: '4.6%' },
  },
  {
    id: 'mode',
    number: 8,
    title: 'Le sélecteur de mode',
    shortLabel: 'Mode',
    summary: 'Choisir entre écrire, proposer ou seulement lire.',
    explanation:
      'Le crayon « Édition » te permet d’écrire librement. Le mode « Suggestion » propose des corrections en couleur.',
    schoolExample:
      'Pour aider un camarade à corriger ses fautes sans effacer sa phrase, passe en « Suggestion ».',
    tip: 'Si tu n’arrives plus à taper, vérifie que tu es bien en mode « Édition ».',
    box: { left: '87.5%', top: '7.5%', width: '8.6%', height: '4.3%' },
  },
];

// Pixel-verified menu row positions (centered on exact text baselines of each PNG)
export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'fichier',
    name: 'Fichier',
    tagline: 'Créer, copier, télécharger ou imprimer',
    intro:
      'Le menu Fichier gère tout ce qui concerne le document entier : faire une copie, le télécharger en PDF ou l’imprimer.',
    imageSrc: './assets/aistudio/image_52fadd10.png',
    aspectRatio: '345 / 644',
    rowLeft: '7.5%',
    rowRight: '2.5%',
    items: [
      {
        id: 'fichier-nouveau',
        label: 'Nouveau',
        explanation: 'Démarre une nouvelle feuille blanche ou un modèle prêt à l’emploi.',
        schoolExample: 'Commencer une fiche de lecture sur un nouveau fichier.',
        band: { top: '6.6%', height: '4.0%' },
      },
      {
        id: 'fichier-ouvrir',
        label: 'Ouvrir',
        shortcut: 'Ctrl + O',
        explanation: 'Ouvre un document déjà enregistré dans ton Google Drive.',
        schoolExample: 'Retrouver ton exposé de la semaine dernière pour le terminer.',
        band: { top: '11.6%', height: '4.0%' },
      },
      {
        id: 'fichier-copie',
        label: 'Créer une copie',
        essentialCm2: true,
        explanation: 'Fabrique ton propre double modifiable d’un document partagé par ton enseignant.',
        schoolExample: 'La maîtresse envoie une fiche en lecture seule : fais « Créer une copie » pour y écrire tes réponses.',
        band: { top: '16.8%', height: '4.0%' },
      },
      {
        id: 'fichier-partager',
        label: 'Partager',
        explanation: 'Autorise un camarade ou ton professeur à voir ou modifier ton fichier.',
        schoolExample: 'Envoyer ton devoir au maître pour qu’il le lise.',
        band: { top: '24.3%', height: '4.0%' },
      },
      {
        id: 'fichier-telecharger',
        label: 'Télécharger',
        essentialCm2: true,
        explanation: 'Enregistre le document sur l’ordinateur (souvent au format PDF ou Word).',
        schoolExample: 'Télécharger ton exposé en PDF pour le déposer sur l’ENT de l’école.',
        band: { top: '34.1%', height: '4.0%' },
      },
      {
        id: 'fichier-renommer',
        label: 'Renommer',
        explanation: 'Change le nom du document (comme en cliquant sur « Document sans titre »).',
        schoolExample: 'Nommer proprement ton devoir : « Poésie L’Albatros - Tom ».',
        band: { top: '46.7%', height: '4.0%' },
      },
      {
        id: 'fichier-historique',
        label: 'Historique des versions',
        isGreyedNote: 'Dans la capture, cette ligne est grisée car le document est tout neuf et n’a pas encore été modifié.',
        explanation: 'Permet de remonter le temps et de retrouver une ancienne version de ton texte.',
        schoolExample: 'Récupérer un paragraphe effacé par erreur la veille.',
        band: { top: '59.3%', height: '4.0%' },
      },
      {
        id: 'fichier-config',
        label: 'Configuration de la page',
        explanation: 'Règle les marges, la couleur de la feuille ou le sens (Portrait ou Paysage).',
        schoolExample: 'Mettre la page en « Paysage » (couchée) pour créer une affiche.',
        band: { top: '86.7%', height: '4.0%' },
      },
      {
        id: 'fichier-imprimer',
        label: 'Imprimer',
        shortcut: 'Ctrl + P',
        essentialCm2: true,
        explanation: 'Envoie ton document vers l’imprimante pour l’avoir sur papier.',
        schoolExample: 'Imprimer ton poème illustré pour le coller dans ton cahier.',
        band: { top: '91.7%', height: '4.0%' },
      },
    ],
  },
  {
    id: 'edition',
    name: 'Édition',
    tagline: 'Annuler, copier-coller et chercher un mot',
    intro:
      'Le menu Édition contient les commandes magiques pour réparer une erreur, copier du texte ou remplacer un mot partout.',
    imageSrc: './assets/aistudio/image_066ffd96.png',
    aspectRatio: '364 / 440',
    rowLeft: '2.5%',
    rowRight: '7.5%',
    items: [
      {
        id: 'edition-annuler',
        label: 'Annuler',
        shortcut: 'Ctrl + Z',
        essentialCm2: true,
        explanation: 'Annule ta toute dernière action si tu viens de faire une bêtise.',
        schoolExample: 'Oups, tu as effacé une phrase ! Appuie sur Ctrl + Z pour la faire revenir.',
        band: { top: '12.7%', height: '5.8%' },
      },
      {
        id: 'edition-retablir',
        label: 'Rétablir',
        shortcut: 'Ctrl + Y',
        explanation: 'Remet ce que tu viens d’annuler si tu changes d’avis.',
        schoolExample: 'Finalement tu voulais garder ce que tu as annulé juste avant.',
        band: { top: '19.6%', height: '5.8%' },
      },
      {
        id: 'edition-couper',
        label: 'Couper',
        shortcut: 'Ctrl + X',
        isGreyedNote: 'Dans la capture, Couper et Copier sont grisés car aucun mot n’est sélectionné !',
        explanation: 'Enlève le texte sélectionné pour le déplacer à un autre endroit.',
        schoolExample: 'Déplacer une phrase du début vers la fin de ta rédaction.',
        band: { top: '30.6%', height: '5.8%' },
      },
      {
        id: 'edition-copier',
        label: 'Copier',
        shortcut: 'Ctrl + C',
        isGreyedNote: 'Grisé tant que tu n’as pas d’abord sélectionné un mot avec ta souris.',
        essentialCm2: true,
        explanation: 'Fait une photocopie du texte sélectionné sans l’effacer.',
        schoolExample: 'Copier une phrase pour la réutiliser plus bas.',
        band: { top: '37.9%', height: '5.8%' },
      },
      {
        id: 'edition-coller',
        label: 'Coller',
        shortcut: 'Ctrl + V',
        essentialCm2: true,
        explanation: 'Pose à l’endroit du curseur le texte que tu viens de Copier ou Couper.',
        schoolExample: 'Coller le texte copié à l’endroit choisi.',
        band: { top: '45.2%', height: '5.8%' },
      },
      {
        id: 'edition-coller-sans',
        label: 'Coller sans la mise en forme',
        shortcut: 'Ctrl + Maj + V',
        explanation: 'Colle le texte proprement avec l’écriture de ta feuille, sans fond gris ni lettres géantes.',
        schoolExample: 'Coller un texte trouvé sur Internet sans copier sa couleur de fond.',
        band: { top: '52.5%', height: '5.8%' },
      },
      {
        id: 'edition-tout',
        label: 'Tout sélectionner',
        shortcut: 'Ctrl + A',
        explanation: 'Sélectionne tout le texte du document d’un seul coup.',
        schoolExample: 'Changer la police de toute ta rédaction en une seule fois.',
        band: { top: '63.7%', height: '5.8%' },
      },
      {
        id: 'edition-rechercher',
        label: 'Rechercher et remplacer',
        shortcut: 'Ctrl + H',
        essentialCm2: true,
        explanation: 'Trouve un mot partout dans la page et peut le corriger partout automatiquement.',
        schoolExample: 'Remplacer d’un coup toutes les fautes sur « nénuphar » dans un long texte.',
        band: { top: '82.4%', height: '5.8%' },
      },
    ],
  },
  {
    id: 'affichage',
    name: 'Affichage',
    tagline: 'Régler ce que tu vois autour de ta feuille',
    intro:
      'Le menu Affichage ne modifie pas tes phrases : il montre ou cache la règle, les onglets ou le plein écran.',
    imageSrc: './assets/aistudio/image_0e195b29.png',
    aspectRatio: '562 / 376',
    rowLeft: '1.5%',
    rowRight: '8.0%',
    items: [
      {
        id: 'aff-mode',
        label: 'Mode',
        explanation: 'Bascule entre Édition (écrire), Suggestion (proposer) et Affichage (juste lire).',
        schoolExample: 'Passer en lecture pour relire ton exposé sans faire de faute de frappe.',
        band: { top: '10.6%', height: '6.8%' },
      },
      {
        id: 'aff-barre',
        label: 'Réduire la barre latérale des onglets et sections',
        shortcut: 'Ctrl + Alt + A puis H',
        explanation: 'Cache ou affiche le panneau des onglets à gauche pour gagner de la place.',
        schoolExample: 'Agrandir la feuille sur un petit ordinateur portable de classe.',
        band: { top: '26.8%', height: '6.8%' },
      },
      {
        id: 'aff-mise-en-page',
        label: 'Afficher la mise en page',
        explanation: 'La coche ✓ montre les bords exacts de la feuille A4 comme elle sera imprimée.',
        schoolExample: 'Savoir exactement où commence la page 2.',
        band: { top: '40.2%', height: '6.8%' },
      },
      {
        id: 'aff-regle',
        label: 'Afficher la règle',
        essentialCm2: true,
        explanation: 'Affiche ou cache la règle graduée en centimètres au-dessus de la feuille.',
        schoolExample: 'Vérifier la largeur de tes marges.',
        band: { top: '48.3%', height: '6.8%' },
      },
      {
        id: 'aff-non-imprimables',
        label: 'Afficher les caractères non imprimables',
        shortcut: 'Ctrl + Maj + P',
        explanation: 'Montre les symboles invisibles (espaces, retours à la ligne) pour repérer les doubles espaces.',
        schoolExample: 'Vérifier que tu n’as pas mis deux espaces entre deux mots.',
        band: { top: '65.3%', height: '6.8%' },
      },
      {
        id: 'aff-plein-ecran',
        label: 'Plein écran',
        explanation: 'Cache les menus pour mieux te concentrer sur ton écriture. Appuie sur Échap pour revenir.',
        schoolExample: 'Écrire ton histoire tranquillement sans distraction.',
        band: { top: '78.2%', height: '6.8%' },
      },
    ],
  },
  {
    id: 'insertion',
    name: 'Insertion',
    tagline: 'Ajouter images, tableaux, liens et sauts de page',
    intro:
      'Dès que tu veux ajouter un élément visuel (photo, tableau, schéma, saut de page), ouvre le menu Insertion !',
    imageSrc: './assets/aistudio/image_73701ab0.png',
    aspectRatio: '433 / 693',
    rowLeft: '6.0%',
    rowRight: '20.5%',
    items: [
      {
        id: 'ins-image',
        label: 'Image',
        essentialCm2: true,
        explanation: 'Ajoute une photo ou une illustration depuis ton ordinateur ou Google Drive.',
        schoolExample: 'Mettre une photo de volcan dans ton exposé de géographie.',
        band: { top: '8.1%', height: '3.8%' },
      },
      {
        id: 'ins-tableau',
        label: 'Tableau',
        essentialCm2: true,
        explanation: 'Crée une grille avec des lignes et des colonnes pour ranger des données.',
        schoolExample: 'Faire un tableau des planètes ou ton emploi du temps.',
        band: { top: '12.7%', height: '3.8%' },
      },
      {
        id: 'ins-lien',
        label: 'Lien',
        shortcut: 'Ctrl + K',
        explanation: 'Transforme un mot en lien cliquable vers un site Internet.',
        schoolExample: 'Citer la page Vikidia où tu as trouvé tes informations.',
        band: { top: '31.2%', height: '3.8%' },
      },
      {
        id: 'ins-dessin',
        label: 'Dessin',
        explanation: 'Trace des formes simples, des flèches ou un petit schéma.',
        schoolExample: 'Dessiner le cycle de l’eau avec des flèches.',
        band: { top: '35.8%', height: '3.8%' },
      },
      {
        id: 'ins-symboles',
        label: 'Symboles',
        explanation: 'Insère des signes spéciaux difficiles à taper au clavier (°, ×, ÷, €…).',
        schoolExample: 'Écrire « 24 °C » ou « 36 ÷ 6 » en maths.',
        band: { top: '44.9%', height: '3.8%' },
      },
      {
        id: 'ins-onglet',
        label: 'Onglet',
        shortcut: 'Maj + F11',
        explanation: 'Ajoute un nouvel onglet dans le panneau de gauche pour trier tes chapitres.',
        schoolExample: 'Séparer ton brouillon et ton texte au propre.',
        band: { top: '56.7%', height: '3.8%' },
      },
      {
        id: 'ins-saut',
        label: 'Saut (Saut de page)',
        essentialCm2: true,
        explanation: 'Passe directement à la page suivante sans appuyer 20 fois sur Entrée.',
        schoolExample: 'Commencer l’introduction juste en haut de la page 2 après ta page de garde.',
        band: { top: '65.9%', height: '3.8%' },
      },
      {
        id: 'ins-elements',
        label: 'Éléments de page',
        explanation: 'Ajoute un en-tête, un pied de page ou des numéros de page.',
        schoolExample: 'Afficher ton prénom automatiquement en haut de chaque page.',
        band: { top: '75.2%', height: '3.8%' },
      },
    ],
  },
  {
    id: 'format',
    name: 'Format',
    tagline: 'Embellir le texte, les listes et les pages',
    intro:
      'Le menu Format sert à soigner la présentation : styles de titres, alignements, colonnes, puces et numéros de page.',
    imageSrc: './assets/aistudio/image_d4aea1e9.png',
    aspectRatio: '384 / 588',
    rowLeft: '2.0%',
    rowRight: '9.5%',
    items: [
      {
        id: 'fmt-texte',
        label: 'Texte',
        explanation: 'Gras, Italique, Souligné, mais aussi Exposant (cm², 1er) et Indice (H₂O).',
        schoolExample: 'Écrire « 12 cm² » avec le petit 2 en haut grâce à Exposant.',
        band: { top: '7.5%', height: '4.4%' },
      },
      {
        id: 'fmt-styles',
        label: 'Styles de paragraphe',
        essentialCm2: true,
        explanation: 'Définit si une ligne est un Titre principal, un Titre 1 ou du Texte normal.',
        schoolExample: 'Donner le style « Titre 1 » aux grandes parties de ton exposé.',
        band: { top: '12.2%', height: '4.4%' },
      },
      {
        id: 'fmt-aligner',
        label: 'Aligner et mettre en retrait',
        explanation: 'Place le texte à gauche, au centre, à droite ou justifié (droit des deux côtés).',
        schoolExample: 'Centrer le titre principal et mettre la date à droite.',
        band: { top: '17.4%', height: '4.4%' },
      },
      {
        id: 'fmt-interligne',
        label: 'Interligne et espace entre paragraphes',
        explanation: 'Écarte ou rapproche les lignes pour rendre la page agréable à lire.',
        schoolExample: 'Mettre un interligne de 1,5 pour aérer une rédaction.',
        band: { top: '23.2%', height: '4.4%' },
      },
      {
        id: 'fmt-colonnes',
        label: 'Colonnes',
        explanation: 'Découpe ta feuille en 2 ou 3 colonnes côte à côte, comme dans un journal.',
        schoolExample: 'Fabriquer le journal de la classe.',
        band: { top: '28.5%', height: '4.4%' },
      },
      {
        id: 'fmt-puces',
        label: 'Puces et numéros',
        essentialCm2: true,
        explanation: 'Crée des listes à points (puces) ou des listes numérotées (1, 2, 3…).',
        schoolExample: 'Lister le matériel d’une expérience de sciences.',
        band: { top: '33.7%', height: '4.4%' },
      },
      {
        id: 'fmt-entetes',
        label: 'En-têtes et pieds de page',
        explanation: 'Zones répétées automatiquement tout en haut ou tout en bas de chaque feuille.',
        schoolExample: 'Écrire « CM2B — École Jean Moulin » en haut de chaque page.',
        band: { top: '42.3%', height: '4.4%' },
      },
      {
        id: 'fmt-numeros-page',
        label: 'Numéros de page',
        explanation: 'Numérote automatiquement tes feuilles (1, 2, 3…) pour ne pas les mélanger.',
        schoolExample: 'Indispensable quand tu imprimes un dossier de plusieurs pages.',
        band: { top: '47.7%', height: '4.4%' },
      },
      {
        id: 'fmt-supprimer',
        label: 'Supprimer la mise en forme',
        shortcut: 'Ctrl + \\',
        explanation: 'Enlève toutes les couleurs, tailles et gras du texte sélectionné pour repartir au propre.',
        schoolExample: 'Nettoyer un paragraphe dont la mise en forme est mélangée.',
        band: { top: '85.9%', height: '4.4%' },
      },
    ],
  },
  {
    id: 'outils',
    name: 'Outils',
    tagline: 'Orthographe, nombre de mots et saisie vocale',
    intro:
      'Le menu Outils te donne des assistants malins : correcteur d’orthographe, compteur de mots, dictionnaire et dictée vocale.',
    imageSrc: './assets/aistudio/image_0b21781b.png',
    aspectRatio: '520 / 589',
    rowLeft: '4.5%',
    rowRight: '8.5%',
    items: [
      {
        id: 'out-orthographe',
        label: 'Grammaire et orthographe',
        essentialCm2: true,
        explanation: 'Relit ton texte et signale les fautes soulignées en rouge ou en bleu.',
        schoolExample: 'Vérifier ton devoir avant de le rendre, puis te relire attentivement.',
        band: { top: '7.6%', height: '4.4%' },
      },
      {
        id: 'out-mots',
        label: 'Nombre de mots',
        shortcut: 'Ctrl + Maj + C',
        essentialCm2: true,
        explanation: 'Compte exactement combien tu as écrit de mots, de caractères et de pages.',
        schoolExample: 'Respecter une consigne du type « Écris un résumé d’au moins 150 mots ».',
        band: { top: '12.9%', height: '4.4%' },
      },
      {
        id: 'out-dictionnaire',
        label: 'Dictionnaire',
        shortcut: 'Ctrl + Maj + Y',
        explanation: 'Affiche la définition d’un mot et des synonymes juste à côté de ta feuille.',
        schoolExample: 'Trouver un synonyme pour éviter les répétitions dans ta rédaction.',
        band: { top: '51.0%', height: '4.4%' },
      },
      {
        id: 'out-traduire',
        label: 'Traduire le document',
        explanation: 'Crée une copie de ton document traduite dans une autre langue.',
        schoolExample: 'Comparer un court texte français et anglais en cours de langue.',
        band: { top: '59.1%', height: '4.4%' },
      },
      {
        id: 'out-voix',
        label: 'Saisie vocale',
        shortcut: 'Ctrl + Maj + S',
        essentialCm2: true,
        explanation: 'Tu parles dans le micro et Google Docs tape tes mots tout seul.',
        schoolExample: 'Dicter rapidement une idée d’histoire ou t’aider si tu fatigues au clavier.',
        band: { top: '64.5%', height: '4.4%' },
      },
    ],
  },
];

// Pixel-verified X positions on image_c05123b1.png (1917 x 67)
export const TOOLBAR_ITEMS: ToolbarItemDoc[] = [
  {
    id: 'tb-menus',
    name: 'Rechercher dans les menus',
    category: 'historique',
    symbol: 'Menus',
    shortcut: 'Alt + /',
    explanation: 'Tu cherches un outil caché ? Tape son nom ici (ex: « tableau ») et clique dessus.',
    schoolExample: 'Taper « image » pour trouver l’insertion d’image en 2 secondes.',
    previewEffect: 'none',
    box: { left: '1.1%', width: '5.2%' },
  },
  {
    id: 'tb-undo',
    name: 'Annuler',
    category: 'historique',
    essentialCm2: true,
    symbol: '↶',
    shortcut: 'Ctrl + Z',
    explanation: 'Annule immédiatement ta dernière action (comme une gomme magique).',
    schoolExample: 'Tu as effacé une ligne sans faire exprès ? Clique sur la flèche gauche !',
    previewEffect: 'undo',
    box: { left: '6.5%', width: '1.5%' },
  },
  {
    id: 'tb-redo',
    name: 'Rétablir',
    category: 'historique',
    symbol: '↷',
    shortcut: 'Ctrl + Y',
    explanation: 'Remet ce que tu viens juste d’annuler.',
    schoolExample: 'Tu as annulé une couleur, puis tu décides finalement de la garder.',
    previewEffect: 'none',
    box: { left: '8.2%', width: '1.5%' },
  },
  {
    id: 'tb-print',
    name: 'Imprimer',
    category: 'historique',
    symbol: 'Impr.',
    shortcut: 'Ctrl + P',
    explanation: 'Ouvre la fenêtre pour imprimer ta feuille sur papier.',
    schoolExample: 'Imprimer ta poésie en 1 exemplaire.',
    previewEffect: 'none',
    box: { left: '9.8%', width: '1.6%' },
  },
  {
    id: 'tb-spell',
    name: 'Vérifier l’orthographe',
    category: 'historique',
    essentialCm2: true,
    symbol: 'A✓',
    explanation: 'Vérifie l’orthographe et la grammaire de tout ton texte.',
    schoolExample: 'Toujours cliquer sur A✓ avant de rendre ton travail.',
    previewEffect: 'none',
    box: { left: '11.5%', width: '1.6%' },
  },
  {
    id: 'tb-paint',
    name: 'Reproduire la mise en forme',
    category: 'historique',
    symbol: 'Rouleau',
    explanation: 'Copie le style (couleur, taille, gras) d’un mot pour l’appliquer à un autre.',
    schoolExample: 'Donner le même look bleu et gras à tous les sous-titres.',
    previewEffect: 'none',
    box: { left: '13.1%', width: '1.6%' },
  },
  {
    id: 'tb-zoom',
    name: 'Zoom (100%)',
    category: 'historique',
    symbol: '100%',
    explanation: 'Agrandit l’affichage à l’écran sans changer la vraie taille à l’impression.',
    schoolExample: 'Passer à 125% si les lettres semblent petites sur ton écran.',
    previewEffect: 'none',
    box: { left: '14.9%', width: '3.9%' },
  },
  {
    id: 'tb-styles',
    name: 'Styles (Normal, Titre...)',
    category: 'texte',
    essentialCm2: true,
    symbol: 'Normal',
    explanation: 'Choisit si la ligne est un texte normal, le grand titre ou un sous-titre.',
    schoolExample: 'Mettre le titre de ton exposé en « Titre » et les parties en « Titre 1 ».',
    previewEffect: 'size-large',
    box: { left: '19.3%', width: '6.6%' },
  },
  {
    id: 'tb-font',
    name: 'Police de caractères',
    category: 'texte',
    symbol: 'Arial',
    explanation: 'Change la forme des lettres (écriture simple, écriture de livre…).',
    schoolExample: 'En classe, garde Arial ou Calibri car elles sont faciles à lire.',
    previewEffect: 'font-arial',
    box: { left: '26.3%', width: '5.3%' },
  },
  {
    id: 'tb-size',
    name: 'Taille de police',
    category: 'texte',
    essentialCm2: true,
    symbol: '- 11 +',
    explanation: 'Rend les lettres plus petites (–) ou plus grandes (+). Le texte normal est en 11 ou 12.',
    schoolExample: 'Taille 11 ou 12 pour les phrases, 18 ou 20 pour le grand titre.',
    previewEffect: 'size-large',
    box: { left: '31.8%', width: '4.5%' },
  },
  {
    id: 'tb-bold',
    name: 'Gras',
    category: 'texte',
    essentialCm2: true,
    symbol: 'B',
    shortcut: 'Ctrl + B',
    explanation: 'Épaissit les lettres pour faire ressortir un mot important (Bold en anglais).',
    schoolExample: 'Mettre en gras les mots importants d’une leçon.',
    previewEffect: 'bold',
    box: { left: '36.7%', width: '1.5%' },
  },
  {
    id: 'tb-italic',
    name: 'Italique',
    category: 'texte',
    essentialCm2: true,
    symbol: 'I',
    shortcut: 'Ctrl + I',
    explanation: 'Penche les lettres vers la droite, pour les titres de livres ou citations.',
    schoolExample: 'Écrire le titre d’un roman en italique : « Le Petit Prince ».',
    previewEffect: 'italic',
    box: { left: '38.3%', width: '1.5%' },
  },
  {
    id: 'tb-underline',
    name: 'Souligné',
    category: 'texte',
    essentialCm2: true,
    symbol: 'U',
    shortcut: 'Ctrl + U',
    explanation: 'Trace un trait sous les mots (Underline en anglais).',
    schoolExample: 'Souligner la date et le titre du cahier.',
    previewEffect: 'underline',
    box: { left: '39.9%', width: '1.5%' },
  },
  {
    id: 'tb-color',
    name: 'Couleur du texte',
    category: 'texte',
    essentialCm2: true,
    symbol: 'A',
    explanation: 'Change la couleur de l’encre des lettres.',
    schoolExample: 'Écrire les consignes en bleu ou les verbes en rouge.',
    previewEffect: 'color-blue',
    box: { left: '41.6%', width: '1.6%' },
  },
  {
    id: 'tb-highlight',
    name: 'Couleur de surlignage',
    category: 'texte',
    essentialCm2: true,
    symbol: 'Surl.',
    explanation: 'Passe un coup de stabilo jaune (ou autre) derrière un mot à retenir.',
    schoolExample: 'Surligner la définition à apprendre pour l’évaluation.',
    previewEffect: 'highlight',
    box: { left: '43.4%', width: '1.6%' },
  },
  {
    id: 'tb-link',
    name: 'Insérer un lien',
    category: 'insertion',
    symbol: 'Lien',
    shortcut: 'Ctrl + K',
    explanation: 'Attache une adresse Internet à un mot pour pouvoir cliquer dessus.',
    schoolExample: 'Ajouter le lien vers une encyclopédie à la fin de ton exposé.',
    previewEffect: 'none',
    box: { left: '45.4%', width: '1.6%' },
  },
  {
    id: 'tb-comment',
    name: 'Ajouter un commentaire',
    category: 'insertion',
    symbol: 'Note',
    shortcut: 'Ctrl + Alt + M',
    explanation: 'Laisse une petite bulle de conseil dans la marge sans changer le texte.',
    schoolExample: 'Écrire à ton camarade : « On pourrait ajouter une carte ici ? »',
    previewEffect: 'none',
    box: { left: '47.1%', width: '1.6%' },
  },
  {
    id: 'tb-image',
    name: 'Insérer une image',
    category: 'insertion',
    essentialCm2: true,
    symbol: 'Image',
    explanation: 'Bouton rapide pour ajouter une photo sur ta feuille.',
    schoolExample: 'Mettre une carte de France dans ton devoir de géographie.',
    previewEffect: 'none',
    box: { left: '48.9%', width: '1.6%' },
  },
  {
    id: 'tb-align',
    name: 'Aligner',
    category: 'paragraphe',
    essentialCm2: true,
    symbol: 'Align.',
    explanation: 'Place ton texte à gauche, au centre (pour les titres), à droite ou justifié.',
    schoolExample: 'Centrer le titre « La Révolution française » au milieu de la page.',
    previewEffect: 'align-center',
    box: { left: '51.1%', width: '2.2%' },
  },
  {
    id: 'tb-linespacing',
    name: 'Interligne',
    category: 'paragraphe',
    symbol: '↕≡',
    explanation: 'Agrandit ou réduit l’espace entre les lignes de texte.',
    schoolExample: 'Aérer un poème entre les strophes.',
    previewEffect: 'none',
    box: { left: '53.3%', width: '1.7%' },
  },
  {
    id: 'tb-checklist',
    name: 'Liste de tâches',
    category: 'paragraphe',
    symbol: '☑',
    explanation: 'Crée des cases à cocher pour suivre ce que tu as déjà fait.',
    schoolExample: 'Préparer la liste d’affaires pour la classe verte.',
    previewEffect: 'none',
    box: { left: '55.1%', width: '2.2%' },
  },
  {
    id: 'tb-bullets',
    name: 'Liste à puces',
    category: 'paragraphe',
    essentialCm2: true,
    symbol: '•≡',
    explanation: 'Ajoute des points devant chaque ligne d’une liste sans ordre précis.',
    schoolExample: 'Lister les animaux de la savane.',
    previewEffect: 'bullets',
    box: { left: '57.4%', width: '2.2%' },
  },
  {
    id: 'tb-numbers',
    name: 'Liste numérotée',
    category: 'paragraphe',
    essentialCm2: true,
    symbol: '1≡',
    explanation: 'Met les chiffres 1., 2., 3. tout seul quand l’ordre est important.',
    schoolExample: 'Écrire les étapes d’une expérience de sciences.',
    previewEffect: 'numbers',
    box: { left: '59.7%', width: '2.2%' },
  },
  {
    id: 'tb-indent-less',
    name: 'Diminuer le retrait',
    category: 'paragraphe',
    symbol: '⇤',
    explanation: 'Rapproche le paragraphe vers le bord gauche.',
    schoolExample: 'Ramener une ligne au bord de la marge.',
    previewEffect: 'none',
    box: { left: '61.9%', width: '1.6%' },
  },
  {
    id: 'tb-indent-more',
    name: 'Augmenter le retrait',
    category: 'paragraphe',
    symbol: '⇥',
    explanation: 'Décale tout le paragraphe vers la droite (alinéa).',
    schoolExample: 'Décaler une citation vers la droite.',
    previewEffect: 'none',
    box: { left: '63.6%', width: '1.6%' },
  },
  {
    id: 'tb-clear',
    name: 'Supprimer la mise en forme',
    category: 'paragraphe',
    symbol: 'Tx',
    shortcut: 'Ctrl + \\',
    explanation: 'Enlève d’un coup le gras, les couleurs et le surlignage sur le texte sélectionné.',
    schoolExample: 'Remettre un paragraphe au propre d’un seul clic.',
    previewEffect: 'clear',
    box: { left: '65.3%', width: '1.6%' },
  },
  {
    id: 'tb-mode',
    name: "Mode d'édition",
    category: 'paragraphe',
    symbol: 'Édition',
    explanation: 'Indique que tu peux écrire librement dans le document.',
    schoolExample: 'Vérifie que « Édition » est choisi pour taper ton devoir.',
    previewEffect: 'none',
    box: { left: '88.2%', width: '7.4%' },
  },
];

export const CM2_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Tu viens d’ouvrir un nouveau fichier. En haut à gauche, il est écrit « Document sans titre ». Que dois-tu faire en premier ?',
    choices: [
      'Cliquer dessus pour donner un vrai nom à ton devoir',
      'Fermer l’ordinateur tout de suite',
      'Appuyer 10 fois sur la touche Entrée',
      'Cliquer sur le bouton Imprimer',
    ],
    correctIndex: 0,
    explanation: 'Bravo ! Renommer ton document tout de suite (par exemple « Exposé Volcans - CM2 ») évite d’avoir plein de fichiers appelés « Document sans titre ».',
    screenshotHint: "Vue générale de l'écran",
    imageSrc: './assets/aistudio/image_01062c69.png',
  },
  {
    id: 'q2',
    question: 'Dans le menu « Édition », pourquoi les commandes « Couper » et « Copier » apparaissent-elles parfois en gris clair ?',
    choices: [
      'Parce que le clavier est cassé',
      'Parce que tu n’as encore sélectionné aucun texte à copier ou couper',
      'Parce que ces outils sont payants',
      'Parce qu’il faut être en mode Plein écran',
    ],
    correctIndex: 1,
    explanation: 'Exactement ! Pour pouvoir Copier (Ctrl+C) ou Couper (Ctrl+X), il faut d’abord sélectionner des mots avec ta souris.',
    screenshotHint: 'Menu Édition',
    imageSrc: './assets/aistudio/image_066ffd96.png',
  },
  {
    id: 'q3',
    question: 'Oups ! Tu viens d’effacer tout un paragraphe de ta rédaction par erreur. Quel raccourci clavier magique le fait revenir tout de suite ?',
    choices: ['Ctrl + P', 'Ctrl + Z (Annuler)', 'Ctrl + B', 'Ctrl + A'],
    correctIndex: 1,
    explanation: 'Oui ! Ctrl + Z (ou la flèche ↶ « Annuler » dans la barre d’outils et dans le menu Édition) annule ta dernière erreur.',
    screenshotHint: 'Menu Édition — Annuler',
    imageSrc: './assets/aistudio/image_066ffd96.png',
  },
  {
    id: 'q4',
    question: 'Ton maître a partagé une fiche d’exercices que tu ne peux pas modifier directement. Quelle commande du menu « Fichier » te permet d’avoir ta propre feuille ?',
    choices: [
      'Placer dans la corbeille',
      'Créer une copie',
      'Langue',
      'Enregistrer une vidéo',
    ],
    correctIndex: 1,
    explanation: 'Parfait ! « Fichier → Créer une copie » fabrique ton propre exemplaire modifiable dans ton Google Drive.',
    screenshotHint: 'Menu Fichier',
    imageSrc: './assets/aistudio/image_52fadd10.png',
  },
  {
    id: 'q5',
    question: 'Dans la barre d’outils, que fait le bouton avec la lettre « B » (à côté de I et U) ?',
    choices: [
      'Il met le texte en Bleu',
      'Il met le texte en Gras (Bold en anglais)',
      'Il crée une Bordure autour de la feuille',
      'Il efface le texte',
    ],
    correctIndex: 1,
    explanation: 'Bien vu ! B vient de l’anglais « Bold » (Gras). I met en Italique et U (Underline) souligne le texte.',
    screenshotHint: "La barre d'outils",
    imageSrc: './assets/aistudio/image_c05123b1.png',
  },
  {
    id: 'q6',
    question: 'Tu veux ajouter un tableau ou une photo de château fort dans ton exposé d’histoire. Quel menu dois-tu ouvrir ?',
    choices: ['Affichage', 'Insertion', 'Outils', 'Édition'],
    correctIndex: 1,
    explanation: 'Bravo ! Tout ce qu’on ajoute sur la page (Image, Tableau, Dessin, Saut de page, Lien) se trouve dans le menu « Insertion ».',
    screenshotHint: 'Menu Insertion',
    imageSrc: './assets/aistudio/image_73701ab0.png',
  },
  {
    id: 'q7',
    question: 'La consigne de ta rédaction dit : « Ton texte doit faire au moins 120 mots ». Où trouver le compteur automatique ?',
    choices: [
      'Outils → Nombre de mots (Ctrl + Maj + C)',
      'Fichier → Configuration de la page',
      'Format → Colonnes',
      'Affichage → Plein écran',
    ],
    correctIndex: 0,
    explanation: 'Super ! Dans « Outils → Nombre de mots », Google Docs compte exactement le nombre de mots et de caractères pour toi.',
    screenshotHint: 'Menu Outils',
    imageSrc: './assets/aistudio/image_0b21781b.png',
  },
  {
    id: 'q8',
    question: 'Tu veux écrire les étapes numérotées (1, 2, 3...) d’une expérience de sciences. Quel bouton de la barre d’outils choisis-tu ?',
    choices: [
      'Le bouton 1≡ (Liste numérotée)',
      'Le bouton Tx (Supprimer la mise en forme)',
      'Le bouton A (Couleur du texte)',
      'La loupe Menus',
    ],
    correctIndex: 0,
    explanation: 'Exact ! La liste numérotée (1≡) ajoute les numéros toute seule, alors que la liste à puces (•≡) met des petits points.',
    screenshotHint: "La barre d'outils",
    imageSrc: './assets/aistudio/image_c05123b1.png',
  },
  {
    id: 'q9',
    question: 'Dans le menu « Format », à quoi sert la commande « Numéros de page » ?',
    choices: [
      'À compter le nombre de fautes d’orthographe',
      'À numéroter automatiquement chaque feuille (1, 2, 3...) en haut ou en bas',
      'À changer la taille des lettres',
      'À traduire le texte en anglais',
    ],
    correctIndex: 1,
    explanation: 'Très bien ! Quand on imprime un exposé de plusieurs feuilles, les numéros de page évitent de mélanger l’ordre des feuilles.',
    screenshotHint: 'Menu Format',
    imageSrc: './assets/aistudio/image_d4aea1e9.png',
  },
  {
    id: 'q10',
    question: 'Tu ne vois plus la règle graduée en centimètres au-dessus de ta feuille. Où peux-tu la réactiver ?',
    choices: [
      'Affichage → Afficher la règle',
      'Édition → Tout sélectionner',
      'Fichier → Imprimer',
      'Outils → Saisie vocale',
    ],
    correctIndex: 0,
    explanation: 'Bravo, champion(ne) ! Le menu « Affichage » sert à montrer ou cacher la règle, la mise en page et la barre des onglets.',
    screenshotHint: 'Menu Affichage',
    imageSrc: './assets/aistudio/image_0e195b29.png',
  },
];
