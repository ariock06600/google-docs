export type ScreenZone = {
  id: string;
  number: number;
  title: string;
  shortLabel: string;
  summary: string;
  explanation: string;
  example: string;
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
  example: string;
  essential?: boolean;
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
  essential?: boolean;
  symbol: string;
  shortcut?: string;
  explanation: string;
  example: string;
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
    summary: 'Pour donner un nom précis à ton document.',
    explanation:
      'Quand tu ouvres un nouveau fichier, il s’appelle « Document sans titre ». Clique dessus pour écrire un vrai nom et le retrouver facilement dans ton espace Drive.',
    example:
      'Remplace « Document sans titre » par « Exposé Volcans - Léa » pour identifier ton travail au premier coup d’œil.',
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
      'Fichier, Édition, Affichage, Insertion, Format, Outils… Chaque mot ouvre un menu avec toutes les actions possibles.',
    example:
      'Tu veux ajouter une photo dans ton document ? Ouvre le menu « Insertion ».',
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
    example:
      'Pour mettre en valeur un titre, clique sur B (Gras) puis sur le bouton Centrer.',
    tip: 'Passe la souris sur une icône sans cliquer pour lire son nom.',
    box: { left: '0.9%', top: '7.4%', width: '86.2%', height: '4.4%' },
  },
  {
    id: 'regle',
    number: 4,
    title: 'La règle graduée',
    shortLabel: 'Règle',
    summary: 'Elle mesure la page en centimètres.',
    explanation:
      'La règle affiche les centimètres en haut. Les parties grises montrent les marges où l’on n’écrit pas.',
    example:
      'La zone d’écriture mesure environ 16 cm de large, comme sur une feuille A4.',
    tip: 'Si elle disparaît, réactive-la dans « Affichage → Afficher la règle ».',
    box: { left: '28.1%', top: '12.0%', width: '42.0%', height: '2.5%' },
  },
  {
    id: 'onglets',
    number: 5,
    title: 'Les onglets du document',
    shortLabel: 'Onglets',
    summary: 'Comme les intercalaires d’un classeur.',
    explanation:
      'Sur la gauche, ce panneau permet de ranger un grand document en plusieurs parties dans un seul fichier.',
    example:
      'Crée un « Onglet 1 : Le système solaire » et un « Onglet 2 : Les planètes ».',
    tip: 'Les titres que tu ajoutes dans la page apparaissent aussi ici pour naviguer en un clic.',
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
    example:
      'Clique sur la feuille blanche et commence à taper ton texte au clavier.',
    tip: 'Google Docs enregistre tout seul sur Internet : tu ne perds pas ton travail.',
    box: { left: '28.1%', top: '15.5%', width: '42.0%', height: '67.5%' },
  },
  {
    id: 'partager',
    number: 7,
    title: 'Le bouton Partager',
    shortLabel: 'Partager',
    summary: 'Pour envoyer ton document ou travailler à plusieurs.',
    explanation:
      'Ce bouton bleu invite d’autres personnes à lire, commenter ou modifier ton document depuis leur ordinateur.',
    example:
      'Pour un travail en binôme, vous pouvez écrire sur la même feuille en même temps.',
    tip: 'Vérifie toujours qui a le droit de lire ou de modifier avant de partager un lien.',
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
    example:
      'Pour relire le texte de quelqu’un et lui proposer une correction sans effacer ses phrases, passe en « Suggestion ».',
    tip: 'Si tu n’arrives plus à taper, vérifie que tu es bien en mode « Édition ».',
    box: { left: '87.5%', top: '7.5%', width: '8.6%', height: '4.3%' },
  },
];

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'fichier',
    name: 'Fichier',
    tagline: 'Créer, copier, télécharger ou imprimer',
    intro:
      'Le menu Fichier regroupe toutes les actions qui concernent le fichier entier : création, copie, partage, téléchargement et impression.',
    imageSrc: './assets/aistudio/image_52fadd10.png',
    aspectRatio: '345 / 644',
    rowLeft: '7.5%',
    rowRight: '2.5%',
    items: [
      {
        id: 'fichier-nouveau',
        label: 'Nouveau',
        explanation: 'Démarre un nouveau document vierge ou à partir d’un modèle prêt à l’emploi.',
        example: 'Ouvrir une nouvelle feuille blanche pour commencer un autre projet.',
        band: { top: '6.6%', height: '4.0%' },
      },
      {
        id: 'fichier-ouvrir',
        label: 'Ouvrir',
        shortcut: 'Ctrl + O',
        explanation: 'Ouvre un document déjà enregistré dans ton Google Drive ou sur ton ordinateur.',
        example: 'Retrouver un texte commencé la semaine dernière pour le terminer.',
        band: { top: '11.6%', height: '4.0%' },
      },
      {
        id: 'fichier-copie',
        label: 'Créer une copie',
        essential: true,
        explanation: 'Fabrique un double exact et modifiable du document.',
        example: 'Si quelqu’un te partage un modèle en lecture seule, fais « Créer une copie » pour avoir ta propre version modifiable.',
        band: { top: '16.8%', height: '4.0%' },
      },
      {
        id: 'fichier-partager',
        label: 'Partager',
        explanation: 'Ouvre les réglages pour autoriser d’autres personnes à voir, commenter ou modifier le fichier.',
        example: 'Envoyer un lien vers ton document à un partenaire de travail.',
        band: { top: '24.3%', height: '4.0%' },
      },
      {
        id: 'fichier-email',
        label: 'Envoyer par e-mail',
        explanation: 'Permet d’envoyer directement le document par courrier électronique (en pièce jointe ou dans le message).',
        example: 'Envoyer rapidement un compte rendu par e-mail sans quitter Google Docs.',
        band: { top: '29.1%', height: '4.0%' },
      },
      {
        id: 'fichier-telecharger',
        label: 'Télécharger',
        essential: true,
        explanation: 'Enregistre une copie du document sur l’ordinateur (format PDF, Word .docx, texte brut, etc.).',
        example: 'Télécharger ton travail en PDF pour l’archiver ou l’envoyer proprement.',
        band: { top: '34.1%', height: '4.0%' },
      },
      {
        id: 'fichier-video',
        label: 'Enregistrer une vidéo',
        explanation: 'Permet d’enregistrer une courte vidéo de présentation (avec ta caméra ou ton écran) liée au document.',
        example: 'Expliquer un document à l’oral en vidéo pour un groupe à distance.',
        band: { top: '39.1%', height: '4.0%' },
      },
      {
        id: 'fichier-renommer',
        label: 'Renommer',
        explanation: 'Change le nom du document (exactement comme quand tu cliques sur le titre en haut à gauche).',
        example: 'Remplacer « Document sans titre » par un nom clair et facile à retrouver.',
        band: { top: '46.7%', height: '4.0%' },
      },
      {
        id: 'fichier-corbeille',
        label: 'Placer dans la corbeille',
        isGreyedNote: 'Grisé dans la capture car le document vient d’être créé et n’est pas encore enregistré dans Drive.',
        explanation: 'Envoie le document dans la corbeille de Google Drive si tu n’en as plus besoin.',
        example: 'Supprimer un vieux brouillon inutile pour garder Drive bien rangé.',
        band: { top: '51.4%', height: '4.0%' },
      },
      {
        id: 'fichier-historique',
        label: 'Historique des versions',
        isGreyedNote: 'Grisé dans la capture car le document est tout neuf et n’a pas encore d’anciennes versions.',
        explanation: 'Affiche toutes les anciennes versions enregistrées automatiquement avec la date et l’heure.',
        example: 'Récupérer un paragraphe effacé par erreur la veille.',
        band: { top: '59.3%', height: '4.0%' },
      },
      {
        id: 'fichier-hors-connexion',
        label: 'Rendre disponible hors connexion',
        explanation: 'Enregistre le document dans le navigateur pour pouvoir le lire et le modifier même sans Internet.',
        example: 'Continuer à travailler dans le train ou dans un endroit sans Wi-Fi.',
        band: { top: '64.2%', height: '4.0%' },
      },
      {
        id: 'fichier-details',
        label: 'Détails',
        isGreyedNote: 'Grisé tant que le document vierge n’a pas été enregistré dans un dossier Drive.',
        explanation: 'Affiche les informations du fichier : dossier d’enregistrement, propriétaire et date de modification.',
        example: 'Vérifier dans quel dossier ton document est rangé.',
        band: { top: '71.8%', height: '4.0%' },
      },
      {
        id: 'fichier-limites',
        label: 'Limites de sécurité',
        isGreyedNote: 'Grisé tant que le document n’a pas de restrictions appliquées.',
        explanation: 'Montre si des règles empêchent de télécharger, imprimer ou copier le document.',
        example: 'Savoir pourquoi le bouton Imprimer est bloqué sur un fichier partagé.',
        band: { top: '76.6%', height: '4.0%' },
      },
      {
        id: 'fichier-langue',
        label: 'Langue',
        explanation: 'Choisit la langue utilisée par le correcteur d’orthographe et de grammaire.',
        example: 'Passer en « Anglais » si tu rédiges un texte entier en anglais.',
        band: { top: '82.0%', height: '4.0%' },
      },
      {
        id: 'fichier-config',
        label: 'Configuration de la page',
        explanation: 'Règle les marges, la taille du papier (A4), la couleur de fond ou l’orientation (Portrait ou Paysage).',
        example: 'Passer la feuille en « Paysage » (couchée) pour créer un tableau large ou une affiche.',
        band: { top: '86.7%', height: '4.0%' },
      },
      {
        id: 'fichier-imprimer',
        label: 'Imprimer',
        shortcut: 'Ctrl + P',
        essential: true,
        explanation: 'Ouvre l’aperçu et envoie ton document vers une imprimante (ou en PDF).',
        example: 'Imprimer un dossier proprement sur papier.',
        band: { top: '91.7%', height: '4.0%' },
      },
    ],
  },
  {
    id: 'edition',
    name: 'Édition',
    tagline: 'Annuler, copier-coller et rechercher un mot',
    intro:
      'Le menu Édition rassemble toutes les commandes pour modifier le contenu : annuler une erreur, copier-coller ou remplacer un mot partout.',
    imageSrc: './assets/aistudio/image_066ffd96.png',
    aspectRatio: '364 / 440',
    rowLeft: '2.5%',
    rowRight: '7.5%',
    items: [
      {
        id: 'edition-annuler',
        label: 'Annuler',
        shortcut: 'Ctrl + Z',
        essential: true,
        explanation: 'Annule immédiatement ta dernière action si tu as fait une erreur.',
        example: 'Tu as supprimé une phrase sans le vouloir ? Ctrl + Z la fait revenir tout de suite.',
        band: { top: '12.3%', height: '5.8%' },
      },
      {
        id: 'edition-retablir',
        label: 'Rétablir',
        shortcut: 'Ctrl + Y',
        explanation: 'Rétablit l’action que tu viens juste d’annuler si tu changes d’avis.',
        example: 'Tu as annulé un changement, puis tu décides finalement de le garder.',
        band: { top: '19.6%', height: '5.8%' },
      },
      {
        id: 'edition-couper',
        label: 'Couper',
        shortcut: 'Ctrl + X',
        isGreyedNote: 'Dans la capture, Couper et Copier sont grisés car aucun texte n’est sélectionné.',
        explanation: 'Retire le texte sélectionné de sa place et le garde en mémoire pour le déplacer ailleurs.',
        example: 'Déplacer un paragraphe du début vers la fin du document.',
        band: { top: '31.4%', height: '5.8%' },
      },
      {
        id: 'edition-copier',
        label: 'Copier',
        shortcut: 'Ctrl + C',
        isGreyedNote: 'Grisé tant que tu n’as pas d’abord sélectionné du texte avec ta souris.',
        essential: true,
        explanation: 'Duplique le texte sélectionné en mémoire sans l’effacer de sa place.',
        example: 'Copier une phrase pour la répéter plus bas dans le document.',
        band: { top: '38.3%', height: '5.8%' },
      },
      {
        id: 'edition-coller',
        label: 'Coller',
        shortcut: 'Ctrl + V',
        essential: true,
        explanation: 'Insère à l’endroit du curseur le contenu que tu viens de Copier ou Couper.',
        example: 'Poser à un nouvel endroit le paragraphe que tu viens de copier.',
        band: { top: '45.3%', height: '5.8%' },
      },
      {
        id: 'edition-coller-sans',
        label: 'Coller sans la mise en forme',
        shortcut: 'Ctrl + Maj + V',
        explanation: 'Colle le texte proprement en adoptant la police et la taille de ton document, sans fond coloré ni police géante.',
        example: 'Coller un texte copié depuis un site web sans garder sa couleur de fond.',
        band: { top: '52.5%', height: '5.8%' },
      },
      {
        id: 'edition-tout',
        label: 'Tout sélectionner',
        shortcut: 'Ctrl + A',
        explanation: 'Sélectionne d’un seul coup tout le contenu du document.',
        example: 'Changer la police de tout un document en une seule fois.',
        band: { top: '63.7%', height: '5.8%' },
      },
      {
        id: 'edition-supprimer',
        label: 'Supprimer',
        isGreyedNote: 'Grisé tant qu’aucun texte ou objet n’est sélectionné.',
        explanation: 'Efface le texte, l’image ou le tableau actuellement sélectionné (comme la touche Suppr du clavier).',
        example: 'Retirer une image ou un bloc de texte sélectionné.',
        band: { top: '71.6%', height: '5.8%' },
      },
      {
        id: 'edition-rechercher',
        label: 'Rechercher et remplacer',
        shortcut: 'Ctrl + H',
        essential: true,
        explanation: 'Cherche un mot partout dans le texte et peut le remplacer automatiquement par un autre.',
        example: 'Corriger en un clic un mot mal orthographié qui apparaît 10 fois.',
        band: { top: '82.4%', height: '5.8%' },
      },
    ],
  },
  {
    id: 'affichage',
    name: 'Affichage',
    tagline: 'Régler ce qui s’affiche autour de la feuille',
    intro:
      'Le menu Affichage ne modifie pas le texte : il règle la façon dont l’interface s’affiche à l’écran (mode, commentaires, règle, plein écran).',
    imageSrc: './assets/aistudio/image_0e195b29.png',
    aspectRatio: '562 / 376',
    rowLeft: '1.5%',
    rowRight: '8.0%',
    items: [
      {
        id: 'aff-mode',
        label: 'Mode',
        explanation: 'Permet de choisir entre Édition (écrire), Suggestion (proposer des corrections) et Affichage (lecture seule).',
        example: 'Passer en mode Affichage pour relire sans risquer de modifier une lettre.',
        band: { top: '10.5%', height: '6.5%' },
      },
      {
        id: 'aff-commentaires',
        label: 'Commentaires',
        explanation: 'Affiche ou masque les bulles de commentaires dans la marge droite du document.',
        example: 'Masquer les commentaires pour lire ton texte au propre avant impression.',
        band: { top: '18.0%', height: '6.5%' },
      },
      {
        id: 'aff-barre',
        label: 'Réduire la barre latérale des onglets et sections',
        shortcut: 'Ctrl + Alt + A puis H',
        explanation: 'Cache ou réaffiche le panneau « Onglets du document » sur la gauche pour gagner de la place.',
        example: 'Agrandir la feuille sur un petit écran d’ordinateur portable.',
        band: { top: '26.8%', height: '6.5%' },
      },
      {
        id: 'aff-mise-en-page',
        label: 'Afficher la mise en page',
        explanation: 'Quand c’est coché (✓), tu vois les bords exacts de chaque page A4, les en-têtes et pieds de page.',
        example: 'Vérifier exactement à quel endroit le texte passe à la page suivante.',
        band: { top: '40.2%', height: '6.5%' },
      },
      {
        id: 'aff-regle',
        label: 'Afficher la règle',
        essential: true,
        explanation: 'Affiche ou cache la règle graduée en centimètres au-dessus de la feuille.',
        example: 'Vérifier la largeur de tes marges et l’alignement des paragraphes.',
        band: { top: '48.3%', height: '6.5%' },
      },
      {
        id: 'aff-equation',
        label: "Afficher la barre d'outils d'équation",
        explanation: 'Fait apparaître une petite barre spéciale pour écrire des formules mathématiques (fractions, racines, symboles grecs).',
        example: 'Écrire proprement une fraction ou une formule de géométrie.',
        band: { top: '56.8%', height: '6.5%' },
      },
      {
        id: 'aff-non-imprimables',
        label: 'Afficher les caractères non imprimables',
        shortcut: 'Ctrl + Maj + P',
        explanation: 'Montre les symboles invisibles (espaces sous forme de points, retours à la ligne, sauts de page).',
        example: 'Repérer facilement si tu as mis deux espaces au lieu d’un entre deux mots.',
        band: { top: '65.4%', height: '6.5%' },
      },
      {
        id: 'aff-plein-ecran',
        label: 'Plein écran',
        explanation: 'Cache tous les menus et barres d’outils pour laisser toute la place à la feuille. Appuie sur Échap pour revenir.',
        example: 'Rester concentré pendant la rédaction d’un long texte.',
        band: { top: '78.4%', height: '6.5%' },
      },
    ],
  },
  {
    id: 'insertion',
    name: 'Insertion',
    tagline: 'Ajouter images, tableaux, graphiques, sauts et notes',
    intro:
      'Dès que tu veux ajouter un élément sur ta feuille (photo, tableau, lien, symbole, saut de page, commentaire), tout passe par le menu Insertion !',
    imageSrc: './assets/aistudio/image_73701ab0.png',
    aspectRatio: '433 / 693',
    rowLeft: '6.0%',
    rowRight: '20.5%',
    items: [
      {
        id: 'ins-image',
        label: 'Image',
        essential: true,
        explanation: 'Ajoute une photo ou une illustration depuis ton ordinateur, Google Drive ou une recherche en ligne.',
        example: 'Illustrer un dossier avec une photo ou un schéma.',
        band: { top: '8.3%', height: '3.8%' },
      },
      {
        id: 'ins-tableau',
        label: 'Tableau',
        essential: true,
        explanation: 'Crée une grille avec des lignes et des colonnes pour organiser des informations.',
        example: 'Faire un tableau comparatif ou un planning de la semaine.',
        band: { top: '12.5%', height: '3.8%' },
      },
      {
        id: 'ins-composants',
        label: 'Composants de base',
        explanation: 'Insère des blocs déjà mis en page : notes de réunion, brouillon d’e-mail, feuille de suivi de projet.',
        example: 'Gagner du temps avec un modèle prêt pour noter les idées d’une réunion.',
        band: { top: '17.3%', height: '3.8%' },
      },
      {
        id: 'ins-chips',
        label: 'Chips intelligents',
        explanation: 'Ajoute de petites étiquettes interactives : date, personne, fichier Drive, lieu ou menu déroulant.',
        example: 'Mettre un menu déroulant « À faire / Terminé » dans un tableau.',
        band: { top: '22.0%', height: '3.8%' },
      },
      {
        id: 'ins-signatures',
        label: 'Signatures électroniques',
        explanation: 'Permet de placer un champ pour faire signer officiellement un document (fonctionnalité Premium).',
        example: 'Utilisé en entreprise pour signer des contrats à distance.',
        band: { top: '26.6%', height: '3.8%' },
      },
      {
        id: 'ins-lien',
        label: 'Lien',
        shortcut: 'Ctrl + K',
        explanation: 'Transforme un mot ou une phrase en lien cliquable vers un site Internet ou une autre partie du document.',
        example: 'Citer tes sources en rendant le nom du site cliquable.',
        band: { top: '31.2%', height: '3.8%' },
      },
      {
        id: 'ins-dessin',
        label: 'Dessin',
        explanation: 'Ouvre une zone de dessin pour tracer des formes, des flèches ou un schéma simple.',
        example: 'Créer un schéma explicatif avec des flèches et des étiquettes.',
        band: { top: '35.8%', height: '3.8%' },
      },
      {
        id: 'ins-graphique',
        label: 'Graphique',
        explanation: 'Insère un graphique en barres, en courbes ou en camembert (souvent relié à Google Sheets).',
        example: 'Montrer des résultats de sondage sous forme de diagramme.',
        band: { top: '40.4%', height: '3.8%' },
      },
      {
        id: 'ins-symboles',
        label: 'Symboles',
        explanation: 'Insère des caractères spéciaux qu’on ne trouve pas facilement sur le clavier (°, ×, ÷, €, flèches, émojis).',
        example: 'Écrire « 24 °C » ou le signe de la division « ÷ ».',
        band: { top: '44.8%', height: '3.8%' },
      },
      {
        id: 'ins-equation',
        label: 'Équation',
        explanation: 'Ajoute une zone spéciale pour taper des formules de mathématiques (fractions, exposants, racines).',
        example: 'Écrire une formule scientifique ou une fraction proprement.',
        band: { top: '49.7%', height: '3.8%' },
      },
      {
        id: 'ins-onglet',
        label: 'Onglet',
        shortcut: 'Maj + F11',
        explanation: 'Ajoute un nouvel onglet dans le panneau de gauche pour trier un document en plusieurs chapitres.',
        example: 'Séparer ton brouillon et la version finale dans deux onglets différents.',
        band: { top: '56.7%', height: '3.8%' },
      },
      {
        id: 'ins-ligne',
        label: 'Ligne horizontale',
        explanation: 'Trace un fin trait gris d’un bord à l’autre de la feuille pour séparer deux sections.',
        example: 'Séparer clairement l’en-tête d’un document du reste du texte.',
        band: { top: '61.4%', height: '3.8%' },
      },
      {
        id: 'ins-saut',
        label: 'Saut (Saut de page)',
        essential: true,
        explanation: 'Passe directement en haut de la page suivante (ou à la colonne suivante) sans appuyer plein de fois sur Entrée.',
        example: 'Commencer un nouveau chapitre bien calé tout en haut de la page 2.',
        band: { top: '65.9%', height: '3.8%' },
      },
      {
        id: 'ins-signet',
        label: 'Signet',
        explanation: 'Pose un repère invisible à un endroit précis du texte pour pouvoir y renvoyer avec un lien.',
        example: 'Créer un lien « Aller à la conclusion » dans un long dossier.',
        band: { top: '70.7%', height: '3.8%' },
      },
      {
        id: 'ins-elements',
        label: 'Éléments de page',
        explanation: 'Ajoute des éléments spéciaux de mise en page : en-tête, pied de page, numéros de page ou filigrane.',
        example: 'Afficher ton nom ou le titre du dossier automatiquement en haut de chaque page.',
        band: { top: '75.2%', height: '3.8%' },
      },
      {
        id: 'ins-commentaire',
        label: 'Commentaire',
        shortcut: 'Ctrl + Alt + M',
        isGreyedNote: 'Grisé dans la capture car aucun mot ou curseur n’est placé dans le texte à commenter.',
        explanation: 'Attache une note de discussion dans la marge à côté d’un mot sélectionné.',
        example: 'Poser une question à un coéquipier sur une phrase précise sans modifier son texte.',
        band: { top: '82.1%', height: '3.8%' },
      },
    ],
  },
  {
    id: 'format',
    name: 'Format',
    tagline: 'Embellir le texte, les listes et la mise en page',
    intro:
      'Le menu Format permet de régler toute l’apparence du document : styles de titres, alignements, colonnes, listes et numéros de page.',
    imageSrc: './assets/aistudio/image_d4aea1e9.png',
    aspectRatio: '384 / 588',
    rowLeft: '2.0%',
    rowRight: '9.5%',
    items: [
      {
        id: 'fmt-texte',
        label: 'Texte',
        explanation: 'Regroupe Gras, Italique, Souligné, Barré, Exposant (m², 1er), Indice (H₂O) et MAJUSCULES/minuscules.',
        example: 'Écrire « 12 cm² » ou « H₂O » avec les petits chiffres bien placés.',
        band: { top: '6.7%', height: '4.4%' },
      },
      {
        id: 'fmt-styles',
        label: 'Styles de paragraphe',
        essential: true,
        explanation: 'Définit si une ligne est un Titre principal, un Titre 1, un Sous-titre ou du Texte normal.',
        example: 'Donner le style « Titre 1 » aux grandes parties pour qu’elles apparaissent dans le plan à gauche.',
        band: { top: '12.2%', height: '4.4%' },
      },
      {
        id: 'fmt-aligner',
        label: 'Aligner et mettre en retrait',
        explanation: 'Place le texte à gauche, au centre, à droite ou justifié (bien droit des deux côtés comme un livre).',
        example: 'Centrer le titre principal et aligner la date à droite.',
        band: { top: '17.4%', height: '4.4%' },
      },
      {
        id: 'fmt-interligne',
        label: 'Interligne et espace entre paragraphes',
        explanation: 'Écarte ou rapproche les lignes pour rendre le texte plus aéré et facile à lire.',
        example: 'Mettre un interligne de 1,5 sur un texte dense.',
        band: { top: '23.0%', height: '4.4%' },
      },
      {
        id: 'fmt-colonnes',
        label: 'Colonnes',
        explanation: 'Découpe la feuille en 2 ou 3 colonnes côte à côte, comme dans un article de journal.',
        example: 'Mettre en page un journal ou un dépliant à plusieurs colonnes.',
        band: { top: '28.5%', height: '4.4%' },
      },
      {
        id: 'fmt-puces',
        label: 'Puces et numéros',
        essential: true,
        explanation: 'Crée des listes à points (puces), des listes numérotées (1, 2, 3…) ou des cases à cocher.',
        example: 'Lister du matériel ou les étapes ordonnées d’une recette.',
        band: { top: '33.7%', height: '4.4%' },
      },
      {
        id: 'fmt-entetes',
        label: 'En-têtes et pieds de page',
        explanation: 'Ouvre et règle les zones tout en haut et tout en bas qui se répètent sur chaque feuille.',
        example: 'Écrire le titre du dossier en haut de chaque page.',
        band: { top: '42.3%', height: '4.4%' },
      },
      {
        id: 'fmt-numeros-page',
        label: 'Numéros de page',
        explanation: 'Ajoute automatiquement le numéro (1, 2, 3…) en haut ou en bas de chaque page.',
        example: 'Indispensable quand on imprime un dossier de plusieurs pages pour ne pas les mélanger.',
        band: { top: '47.7%', height: '4.4%' },
      },
      {
        id: 'fmt-orientation',
        label: 'Orientation de la page',
        explanation: 'Bascule la feuille entre Portrait (verticale) et Paysage (horizontale).',
        example: 'Mettre une seule page en Paysage pour afficher un très grand tableau.',
        band: { top: '53.1%', height: '4.4%' },
      },
      {
        id: 'fmt-sans-pages',
        label: 'Passer au format Sans pages',
        explanation: 'Supprime les coupures de pages : la feuille devient un long ruban continu adapté aux écrans.',
        example: 'Lire un document avec des tableaux très larges sans être coupé par les bords de page.',
        band: { top: '58.6%', height: '4.4%' },
      },
      {
        id: 'fmt-tableau',
        label: 'Tableau',
        isGreyedNote: 'Grisé dans la capture car le curseur n’est pas placé à l’intérieur d’un tableau.',
        explanation: 'Ajoute ou supprime des lignes/colonnes et change la couleur des cases d’un tableau.',
        example: 'Colorier la première ligne d’un tableau en bleu clair.',
        band: { top: '66.9%', height: '4.4%' },
      },
      {
        id: 'fmt-image',
        label: 'Image',
        isGreyedNote: 'Grisé dans la capture car aucune image n’est sélectionnée sur la feuille.',
        explanation: 'Permet de rogner une image, la pivoter ou ajuster sa luminosité.',
        example: 'Couper les bords inutiles d’une photo ajoutée sur ta page.',
        band: { top: '72.6%', height: '4.4%' },
      },
      {
        id: 'fmt-bordures',
        label: 'Bordures et lignes',
        isGreyedNote: 'Grisé tant qu’aucune bordure de tableau ou de paragraphe n’est sélectionnée.',
        explanation: 'Change l’épaisseur, la couleur et le style (plein ou pointillé) des bordures.',
        example: 'Épaissir le contour d’un tableau.',
        band: { top: '77.8%', height: '4.4%' },
      },
      {
        id: 'fmt-supprimer',
        label: 'Supprimer la mise en forme',
        shortcut: 'Ctrl + \\',
        explanation: 'Enlève toutes les couleurs, tailles et gras du texte sélectionné pour revenir au style normal.',
        example: 'Nettoyer d’un clic un paragraphe dont la présentation est devenue illisible.',
        band: { top: '86.1%', height: '4.4%' },
      },
    ],
  },
  {
    id: 'outils',
    name: 'Outils',
    tagline: 'Orthographe, nombre de mots, dictionnaire et voix',
    intro:
      'Le menu Outils contient tous les assistants intelligents pour vérifier ton texte, compter les mots, traduire ou dicter à la voix.',
    imageSrc: './assets/aistudio/image_0b21781b.png',
    aspectRatio: '520 / 589',
    rowLeft: '4.5%',
    rowRight: '8.5%',
    items: [
      {
        id: 'out-orthographe',
        label: 'Grammaire et orthographe',
        essential: true,
        explanation: 'Relit tout le document et repère les fautes soulignées en rouge (orthographe) ou en bleu (grammaire).',
        example: 'Faire une vérification complète avant d’envoyer ou d’imprimer ton document.',
        band: { top: '7.6%', height: '4.4%' },
      },
      {
        id: 'out-mots',
        label: 'Nombre de mots',
        shortcut: 'Ctrl + Maj + C',
        essential: true,
        explanation: 'Compte exactement le nombre de pages, de mots et de caractères.',
        example: 'Vérifier si ton texte respecte une limite de mots demandée.',
        band: { top: '12.7%', height: '4.4%' },
      },
      {
        id: 'out-suggestions',
        label: 'Examiner les modifications suggérées',
        shortcut: 'Ctrl + Alt + O puis U',
        explanation: 'Affiche la liste de toutes les corrections proposées en mode Suggestion pour les accepter ou les refuser.',
        example: 'Valider une par une les corrections proposées par un relecteur.',
        band: { top: '18.4%', height: '4.4%' },
      },
      {
        id: 'out-comparer',
        label: 'Comparer des documents',
        isGreyedNote: 'Grisé dans la capture car le document vierge n’a pas encore été enregistré.',
        explanation: 'Compare deux fichiers pour montrer automatiquement toutes les différences entre les deux textes.',
        example: 'Voir ce qui a changé entre la première et la deuxième version d’un texte.',
        band: { top: '23.6%', height: '4.4%' },
      },
      {
        id: 'out-citations',
        label: 'Citations',
        explanation: 'Aide à écrire proprement la bibliographie (les livres ou sites utilisés) en bas d’un dossier.',
        example: 'Ajouter automatiquement les références d’un livre cité dans un exposé.',
        band: { top: '29.3%', height: '4.4%' },
      },
      {
        id: 'out-signatures',
        label: 'Signatures électroniques',
        explanation: 'Gère les demandes de signature électronique sur le document (option Premium).',
        example: 'Utilisé pour faire signer un accord officiel en ligne.',
        band: { top: '34.7%', height: '4.4%' },
      },
      {
        id: 'out-numeros-ligne',
        label: 'Numéros de ligne',
        explanation: 'Affiche un numéro (1, 2, 3…) dans la marge à gauche devant chaque ligne de texte.',
        example: 'Très pratique pour dire « regarde à la ligne 14 » lors d’une relecture à plusieurs.',
        band: { top: '40.1%', height: '4.4%' },
      },
      {
        id: 'out-objets',
        label: 'Objets associés',
        explanation: 'Liste et met à jour les graphiques ou tableaux reliés depuis un autre fichier Google Sheets.',
        example: 'Actualiser un graphique si les chiffres ont changé dans ton tableau.',
        band: { top: '45.6%', height: '4.4%' },
      },
      {
        id: 'out-dictionnaire',
        label: 'Dictionnaire',
        shortcut: 'Ctrl + Maj + Y',
        explanation: 'Ouvre un dictionnaire sur le côté pour vérifier le sens d’un mot ou trouver des synonymes.',
        example: 'Trouver un synonyme pour éviter de répéter toujours le même mot.',
        band: { top: '51.0%', height: '4.4%' },
      },
      {
        id: 'out-traduire',
        label: 'Traduire le document',
        explanation: 'Crée une copie complète du document traduite dans une autre langue.',
        example: 'Obtenir une version anglaise ou espagnole d’un texte pour la comparer.',
        band: { top: '59.1%', height: '4.4%' },
      },
      {
        id: 'out-voix',
        label: 'Saisie vocale',
        shortcut: 'Ctrl + Maj + S',
        essential: true,
        explanation: 'Active le micro : tu parles et Google Docs écrit tes phrases tout seul.',
        example: 'Dicter rapidement des idées sans utiliser le clavier.',
        band: { top: '64.5%', height: '4.4%' },
      },
      {
        id: 'out-gemini',
        label: 'Gemini',
        explanation: 'Ouvre l’assistant IA intégré à Google Docs (selon ton compte) pour aider à rédiger ou résumer.',
        example: 'Demander une idée de plan pour structurer un document.',
        band: { top: '70.2%', height: '4.4%' },
      },
      {
        id: 'out-notifications',
        label: 'Paramètres de notification',
        explanation: 'Règle quand recevoir un e-mail si quelqu’un ajoute un commentaire ou modifie le fichier.',
        example: 'Être prévenu dès qu’un partenaire ajoute une note sur un travail partagé.',
        band: { top: '78.3%', height: '4.4%' },
      },
      {
        id: 'out-preferences',
        label: 'Préférences',
        explanation: 'Personnalise les aides automatiques (guillemets français, listes automatiques, remplacements rapides).',
        example: 'Faire remplacer automatiquement « (c) » par « © ».',
        band: { top: '84.0%', height: '4.4%' },
      },
      {
        id: 'out-accessibilite',
        label: 'Accessibilité',
        explanation: 'Active les réglages pour les lecteurs d’écran, la loupe ou le braille.',
        example: 'Permettre la lecture vocale de l’interface pour les personnes malvoyantes.',
        band: { top: '89.1%', height: '4.4%' },
      },
    ],
  },
];

export const TOOLBAR_ITEMS: ToolbarItemDoc[] = [
  {
    id: 'tb-menus',
    name: 'Rechercher dans les menus',
    category: 'historique',
    symbol: 'Menus',
    shortcut: 'Alt + /',
    explanation: 'Tu cherches un outil caché ? Tape son nom ici (ex: « tableau ») et clique dessus.',
    example: 'Taper « image » pour trouver l’insertion d’image en 2 secondes.',
    previewEffect: 'none',
    box: { left: '1.1%', width: '5.2%' },
  },
  {
    id: 'tb-undo',
    name: 'Annuler',
    category: 'historique',
    essential: true,
    symbol: '↶',
    shortcut: 'Ctrl + Z',
    explanation: 'Annule immédiatement ta dernière action (comme une gomme magique).',
    example: 'Tu as effacé une ligne sans faire exprès ? Clique sur la flèche gauche !',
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
    example: 'Tu as annulé une couleur, puis tu décides finalement de la garder.',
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
    example: 'Imprimer un document en un ou plusieurs exemplaires.',
    previewEffect: 'none',
    box: { left: '9.8%', width: '1.6%' },
  },
  {
    id: 'tb-spell',
    name: 'Vérifier l’orthographe',
    category: 'historique',
    essential: true,
    symbol: 'A✓',
    explanation: 'Vérifie l’orthographe et la grammaire de tout ton texte.',
    example: 'Toujours cliquer sur A✓ avant de finaliser ton document.',
    previewEffect: 'none',
    box: { left: '11.5%', width: '1.6%' },
  },
  {
    id: 'tb-paint',
    name: 'Reproduire la mise en forme',
    category: 'historique',
    symbol: 'Rouleau',
    explanation: 'Copie le style (couleur, taille, gras) d’un mot pour l’appliquer à un autre.',
    example: 'Donner le même look bleu et gras à tous les sous-titres.',
    previewEffect: 'none',
    box: { left: '13.1%', width: '1.6%' },
  },
  {
    id: 'tb-zoom',
    name: 'Zoom (100%)',
    category: 'historique',
    symbol: '100%',
    explanation: 'Agrandit l’affichage à l’écran sans changer la vraie taille à l’impression.',
    example: 'Passer à 125% si les lettres semblent petites sur ton écran.',
    previewEffect: 'none',
    box: { left: '14.9%', width: '3.9%' },
  },
  {
    id: 'tb-styles',
    name: 'Styles (Normal, Titre...)',
    category: 'texte',
    essential: true,
    symbol: 'Normal',
    explanation: 'Choisit si la ligne est un texte normal, le grand titre ou un sous-titre.',
    example: 'Mettre le grand titre en « Titre » et les parties en « Titre 1 ».',
    previewEffect: 'size-large',
    box: { left: '19.3%', width: '6.6%' },
  },
  {
    id: 'tb-font',
    name: 'Police de caractères',
    category: 'texte',
    symbol: 'Arial',
    explanation: 'Change la forme des lettres (écriture simple, écriture de livre…).',
    example: 'Choisir Arial ou Calibri pour un texte clair et facile à lire.',
    previewEffect: 'font-arial',
    box: { left: '26.3%', width: '5.3%' },
  },
  {
    id: 'tb-size',
    name: 'Taille de police',
    category: 'texte',
    essential: true,
    symbol: '- 11 +',
    explanation: 'Rend les lettres plus petites (–) ou plus grandes (+). Le texte normal est en 11 ou 12.',
    example: 'Taille 11 ou 12 pour les phrases, 18 ou 20 pour le grand titre.',
    previewEffect: 'size-large',
    box: { left: '31.8%', width: '4.5%' },
  },
  {
    id: 'tb-bold',
    name: 'Gras',
    category: 'texte',
    essential: true,
    symbol: 'B',
    shortcut: 'Ctrl + B',
    explanation: 'Épaissit les lettres pour faire ressortir un mot important (Bold en anglais).',
    example: 'Mettre en gras les mots-clés d’un texte.',
    previewEffect: 'bold',
    box: { left: '36.7%', width: '1.5%' },
  },
  {
    id: 'tb-italic',
    name: 'Italique',
    category: 'texte',
    essential: true,
    symbol: 'I',
    shortcut: 'Ctrl + I',
    explanation: 'Penche les lettres vers la droite, pour les titres de livres ou citations.',
    example: 'Écrire le titre d’un roman en italique : « Le Petit Prince ».',
    previewEffect: 'italic',
    box: { left: '38.3%', width: '1.5%' },
  },
  {
    id: 'tb-underline',
    name: 'Souligné',
    category: 'texte',
    essential: true,
    symbol: 'U',
    shortcut: 'Ctrl + U',
    explanation: 'Trace un trait sous les mots (Underline en anglais).',
    example: 'Souligner la date ou un titre important.',
    previewEffect: 'underline',
    box: { left: '39.9%', width: '1.5%' },
  },
  {
    id: 'tb-color',
    name: 'Couleur du texte',
    category: 'texte',
    essential: true,
    symbol: 'A',
    explanation: 'Change la couleur de l’encre des lettres.',
    example: 'Écrire les titres en bleu ou mettre un mot important en couleur.',
    previewEffect: 'color-blue',
    box: { left: '41.6%', width: '1.6%' },
  },
  {
    id: 'tb-highlight',
    name: 'Couleur de surlignage',
    category: 'texte',
    essential: true,
    symbol: 'Surl.',
    explanation: 'Passe un coup de stabilo jaune (ou autre) derrière un mot à retenir.',
    example: 'Surligner une définition importante à retenir.',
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
    example: 'Ajouter le lien vers une page web de référence.',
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
    example: 'Écrire une remarque : « On pourrait ajouter une carte ici ? »',
    previewEffect: 'none',
    box: { left: '47.1%', width: '1.6%' },
  },
  {
    id: 'tb-image',
    name: 'Insérer une image',
    category: 'insertion',
    essential: true,
    symbol: 'Image',
    explanation: 'Bouton rapide pour ajouter une photo sur ta feuille.',
    example: 'Mettre une photo ou une carte pour illustrer ton document.',
    previewEffect: 'none',
    box: { left: '48.9%', width: '1.6%' },
  },
  {
    id: 'tb-align',
    name: 'Aligner',
    category: 'paragraphe',
    essential: true,
    symbol: 'Align.',
    explanation: 'Place ton texte à gauche, au centre (pour les titres), à droite ou justifié.',
    example: 'Centrer le titre principal bien au milieu de la page.',
    previewEffect: 'align-center',
    box: { left: '51.1%', width: '2.2%' },
  },
  {
    id: 'tb-linespacing',
    name: 'Interligne',
    category: 'paragraphe',
    symbol: '↕≡',
    explanation: 'Agrandit ou réduit l’espace entre les lignes de texte.',
    example: 'Aérer un texte ou un poème entre les paragraphes.',
    previewEffect: 'none',
    box: { left: '53.3%', width: '1.7%' },
  },
  {
    id: 'tb-checklist',
    name: 'Liste de tâches',
    category: 'paragraphe',
    symbol: '☑',
    explanation: 'Crée des cases à cocher pour suivre ce que tu as déjà fait.',
    example: 'Préparer une liste de choses à emporter ou à faire.',
    previewEffect: 'none',
    box: { left: '55.1%', width: '2.2%' },
  },
  {
    id: 'tb-bullets',
    name: 'Liste à puces',
    category: 'paragraphe',
    essential: true,
    symbol: '•≡',
    explanation: 'Ajoute des points devant chaque ligne d’une liste sans ordre précis.',
    example: 'Lister les différents éléments d’un thème.',
    previewEffect: 'bullets',
    box: { left: '57.4%', width: '2.2%' },
  },
  {
    id: 'tb-numbers',
    name: 'Liste numérotée',
    category: 'paragraphe',
    essential: true,
    symbol: '1≡',
    explanation: 'Met les chiffres 1., 2., 3. tout seul quand l’ordre est important.',
    example: 'Écrire les étapes d’une méthode ou d’une recette dans l’ordre.',
    previewEffect: 'numbers',
    box: { left: '59.7%', width: '2.2%' },
  },
  {
    id: 'tb-indent-less',
    name: 'Diminuer le retrait',
    category: 'paragraphe',
    symbol: '⇤',
    explanation: 'Rapproche le paragraphe vers le bord gauche.',
    example: 'Ramener une ligne au bord de la marge.',
    previewEffect: 'none',
    box: { left: '61.9%', width: '1.6%' },
  },
  {
    id: 'tb-indent-more',
    name: 'Augmenter le retrait',
    category: 'paragraphe',
    symbol: '⇥',
    explanation: 'Décale tout le paragraphe vers la droite (alinéa).',
    example: 'Décaler une citation vers la droite.',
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
    example: 'Remettre un paragraphe au propre d’un seul clic.',
    previewEffect: 'clear',
    box: { left: '65.3%', width: '1.6%' },
  },
  {
    id: 'tb-mode',
    name: "Mode d'édition",
    category: 'paragraphe',
    symbol: 'Édition',
    explanation: 'Indique que tu peux écrire librement dans le document.',
    example: 'Vérifie que « Édition » est choisi pour taper ton texte.',
    previewEffect: 'none',
    box: { left: '88.2%', width: '7.4%' },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Tu viens d’ouvrir un nouveau fichier. En haut à gauche, il est écrit « Document sans titre ». Que dois-tu faire en premier ?',
    choices: [
      'Cliquer dessus pour donner un vrai nom à ton document',
      'Fermer l’ordinateur tout de suite',
      'Appuyer 10 fois sur la touche Entrée',
      'Cliquer sur le bouton Imprimer',
    ],
    correctIndex: 0,
    explanation: 'Bravo ! Renommer ton document tout de suite (par exemple « Exposé Volcans ») évite d’avoir plein de fichiers appelés « Document sans titre ».',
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
    question: 'Oups ! Tu viens d’effacer tout un paragraphe par erreur. Quel raccourci clavier magique le fait revenir tout de suite ?',
    choices: ['Ctrl + P', 'Ctrl + Z (Annuler)', 'Ctrl + B', 'Ctrl + A'],
    correctIndex: 1,
    explanation: 'Oui ! Ctrl + Z (ou la flèche ↶ « Annuler » dans la barre d’outils et dans le menu Édition) annule ta dernière erreur.',
    screenshotHint: 'Menu Édition — Annuler',
    imageSrc: './assets/aistudio/image_066ffd96.png',
  },
  {
    id: 'q4',
    question: 'On t’a partagé une fiche modèle que tu ne peux pas modifier directement. Quelle commande du menu « Fichier » te permet d’avoir ta propre feuille ?',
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
    question: 'Tu veux ajouter un tableau ou une photo dans ton document. Quel menu dois-tu ouvrir ?',
    choices: ['Affichage', 'Insertion', 'Outils', 'Édition'],
    correctIndex: 1,
    explanation: 'Bravo ! Tout ce qu’on ajoute sur la page (Image, Tableau, Dessin, Saut de page, Lien) se trouve dans le menu « Insertion ».',
    screenshotHint: 'Menu Insertion',
    imageSrc: './assets/aistudio/image_73701ab0.png',
  },
  {
    id: 'q7',
    question: 'La consigne dit : « Ton texte doit faire au moins 120 mots ». Où trouver le compteur automatique ?',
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
    question: 'Tu veux écrire les étapes numérotées (1, 2, 3...) d’une recette ou d’une méthode. Quel bouton de la barre d’outils choisis-tu ?',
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
    explanation: 'Très bien ! Quand on imprime un dossier de plusieurs feuilles, les numéros de page évitent de mélanger l’ordre des feuilles.',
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
    explanation: 'Bravo ! Le menu « Affichage » sert à montrer ou cacher la règle, la mise en page, les commentaires et la barre des onglets.',
    screenshotHint: 'Menu Affichage',
    imageSrc: './assets/aistudio/image_0e195b29.png',
  },
];
