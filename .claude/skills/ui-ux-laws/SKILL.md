---
name: ui-ux-laws
description: >
  Lois UX et principes de design visuel à appliquer dès qu'une tâche conçoit,
  modifie, critique ou vérifie une interface, dans n'importe quel projet :
  page web, application, composant, formulaire, maquette, artefact, e-mail,
  diagramme. Utiliser avant la première modification d'interface, puis passer
  la check-list avant de livrer. Utiliser aussi quand l'utilisateur demande
  les lois UX ou les principes de design.
---

# Lois UX et principes de design

Ces règles valent pour toute tâche d'UI/UX, quel que soit le projet. Elles
s'ajoutent aux consignes du projet (charte, design system) sans les remplacer :
en cas de conflit, la charte du projet décide et l'écart est signalé.

Déroulé :
1. Avant de dessiner, identifier l'objectif de l'utilisateur sur l'écran et l'action principale.
2. Concevoir en appliquant les sections 1 à 6.
3. Vérifier le rendu réel (navigateur, capture) avec la check-list de la section 7.
4. Dans le compte rendu, citer les lois qui ont guidé les décisions marquantes (section 8).

## 1. Perception et regroupement (Gestalt)

- **Proximité** : ce qui va ensemble est proche. L'espace entre deux groupes est nettement plus grand que l'espace à l'intérieur d'un groupe.
- **Région commune** : un fond, une bordure ou une carte partagés matérialisent un groupe.
- **Similarité** : même apparence = même rôle. Un lien ressemble toujours à un lien, un bouton à un bouton, sur tout le produit.
- **Connexion uniforme** : relier visuellement ce qui est lié (lignes d'étapes, conteneur commun, flèches).
- **Prägnanz** : formes et icônes simples, lisibles au premier regard, sans ambiguïté.
- **Continuité et figure-fond** : les alignements guident l'œil ; le sujet se détache clairement de son fond.

## 2. Décision et charge cognitive

- **Hick** : peu de choix, ordonnés ; l'option recommandée est mise en avant ; une tâche complexe est découpée en étapes. Ne pas simplifier jusqu'à rendre l'interface abstraite.
- **Miller et chunking** : regrouper l'information en blocs courts et nommés (numéros, listes, sections). Ce n'est pas une limite rigide de 7 éléments : c'est découper.
- **Charge cognitive et surcharge d'information** : retirer ce qui n'aide pas la tâche ; une idée principale par écran ; un texte qui se lit en balayage.
- **Divulgation progressive** : options avancées, détails et réglages repliés ou à l'étape suivante.
- **Occam et Pareto** : la solution la plus simple qui marche ; soigner d'abord les 20 % de fonctions qui servent 80 % des usages.
- **Tesler** : la complexité irréductible est absorbée par le système (valeurs par défaut, détection, préremplissage, formats tolérés), pas laissée à l'utilisateur.
- **Moindre effort** : le chemin le plus court vers l'objectif est le chemin par défaut.
- **Parkinson** : annoncer la durée ou le nombre d'étapes (« 2 minutes », « étape 2 sur 3 ») pour que la tâche ne s'étire pas.

## 3. Attention et mémoire

- **Von Restorff** : l'information ou l'action clé est la seule qui se distingue. Une seule action principale par vue ; l'emphase reste rare. Ne jamais distinguer uniquement par la couleur ou par le mouvement (daltonisme, mouvement réduit).
- **Position sérielle** : le plus important au début et à la fin des listes, menus et barres de navigation.
- **Lecture en F et attention sélective** : contenu clé en haut et à gauche ; titres, débuts de phrases et libellés porteurs de sens ; pas d'information vitale noyée dans un paragraphe.
- **Zeigarnik, gradient d'objectif, progression dotée** : montrer ce qui reste à faire et le chemin déjà parcouru (barre de progression, profil complété à 60 %, brouillon repris).
- **Le visuel retient mieux que le verbal** : illustrer, associer une icône à un libellé (jamais une icône seule pour une action importante).
- **Indices de regard** : un visage ou une flèche qui regarde vers le contenu y dirige l'attention.

## 4. Interaction

- **Fitts** : cibles grandes (au moins 44 × 44 px au toucher, 24 px au clic), espacées, proches de là où l'utilisateur regarde ; action principale à portée du pouce sur mobile.
- **Doherty** : répondre en moins de 400 ms ; sinon un retour immédiat (état de chargement, squelette, mise à jour optimiste, barre de progression).
- **Boucle de rétroaction** : chaque action a un retour visible ; chaque composant a ses états survol, focus, actif, désactivé, chargement, succès et erreur.
- **Postel** : accepter des saisies variées (espaces, majuscules, formats de date ou de téléphone) et les normaliser ; messages d'erreur précis, au bon endroit, qui disent comment corriger ; ne jamais perdre une saisie.
- **Jakob, modèle mental, effet d'attente** : suivre les conventions du web et de la plateforme (logo vers l'accueil, navigation en haut, compte en haut à droite, liens reconnaissables). Innover seulement là où cela apporte quelque chose ; lors d'une refonte, ménager la transition.
- **Paradoxe de l'utilisateur actif** : personne ne lit le manuel. Guidage dans le contexte, valeurs par défaut utiles, états vides qui disent quoi faire.
- **Flow** : pas d'interruption inutile, pas de modale bloquante sans raison, transitions rapides.

## 5. Émotion, confiance et éthique

- **Esthétique-utilisabilité** : soigner la finition (alignements, rythme, typographie), car un beau rendu inspire confiance. Mais il masque aussi des défauts : juger l'usage, pas seulement l'apparence.
- **Peak-End** : soigner le moment fort et la fin du parcours (confirmation, succès, état final) ; une expérience négative pèse plus qu'une positive ; ne pas finir sur une erreur.
- **Fogg (motivation × capacité × déclencheur)** et **biais cognitifs** : proposer l'action au moment où l'utilisateur est motivé et où elle est facile.
- **Éthique** : aucun dark pattern (fausse urgence, case précochée, désinscription cachée, défilement infini, récompense aléatoire, culpabilisation). Respecter le temps, l'attention et la vie privée.

## 6. Composition visuelle

- **Hiérarchie et point focal** : un seul point focal par écran ; échelle claire titre > sous-titre > corps ; l'essentiel se comprend en cinq secondes.
- **Alignement et grille** : tout s'aligne sur une grille ; alignement optique quand l'alignement géométrique trompe l'œil (icônes, ponctuation).
- **Espacement et espace négatif** : échelle d'espacement constante (multiples de 4 ou 8 px) ; l'espace vide est volontaire et plus généreux autour de ce qui compte.
- **Contraste** : au moins WCAG AA (4,5:1 pour le texte, 3:1 pour les grands textes et les composants) ; opposer clair et foncé, grand et petit, plein et vide pour faire ressortir l'essentiel.
- **Typographie** : deux familles au plus ; corps d'au moins 16 px, interligne de 1,5 à 1,8, lignes de 45 à 75 caractères ; graisse et taille servent la hiérarchie, pas la décoration ; soigner l'approche et la hauteur d'x.
- **Couleur** : palette restreinte où chaque couleur a un sens (action, état, information) ; la couleur renforce un message, elle ne le porte jamais seule.
- **Équilibre** : symétrique pour la stabilité, asymétrique pour le dynamisme, radial autour d'un centre ; répartir le poids visuel.
- **Proportion et échelle** : rapports de taille cohérents (échelle typographique, nombre d'or, règle des tiers pour les compositions et les visuels) ; la taille signale l'importance.
- **Unité, répétition, motif, rythme** : mêmes composants, espacements et styles partout ; une variation volontaire (variété, contraste, juxtaposition, élément aléatoire maîtrisé) crée l'accent sans casser l'ensemble.
- **Mouvement et lignes** : les animations et les lignes guident l'œil vers l'action ; durée de 150 à 300 ms ; respecter `prefers-reduced-motion`.
- **Profondeur, texture, perspective** : ombres et calques signifient l'élévation (menu, modale), jamais une décoration gratuite.
- **Qualité et itération** : le soin des détails fait la différence ; itérer à partir du rendu réel, pas seulement du code.

## 7. Check-list avant de livrer

Vérifier sur le rendu réel, bureau et mobile :

1. **Hiérarchie** : l'élément le plus important est-il vu en premier ?
2. **Alignement** : tout est-il aligné sur une grille, les éléments liés regroupés ?
3. **Contraste** : le texte est-il lisible (AA) et l'information compréhensible sans la couleur ?
4. **Espacement** : l'espacement est-il régulier et intentionnel, chaque bloc a-t-il de l'air ?
5. **Point focal et action** : une seule action principale par vue, évidente, grande et facile à atteindre ?
6. **Choix** : le nombre d'options est-il réduit, le reste en divulgation progressive ?
7. **Retour** : chaque action répond-elle en moins de 400 ms ou affiche-t-elle un indicateur ?
8. **Saisie** : les champs sont-ils tolérants, les erreurs explicites, sans perte de données ?
9. **Conventions** : les habitudes du web et de la plateforme sont-elles respectées ?
10. **États** : états vides, chargement, erreur et succès sont-ils conçus ?
11. **Parcours** : le moment fort et la fin du parcours sont-ils soignés ?
12. **Mobile** : cibles d'au moins 44 px, aucun défilement horizontal, action principale à portée du pouce ?
13. **Accessibilité** : focus visible, navigation au clavier, libellés et textes alternatifs, mouvement réduit respecté ?
14. **Éthique** : aucun motif manipulateur ?

## 8. Compte rendu

Citer brièvement les lois appliquées pour les décisions marquantes, par exemple :
« Hick : trois choix au lieu de sept », « Fitts : bouton principal pleine largeur sur mobile »,
« Von Restorff : seule l'action d'inscription est en couleur d'accent ».
Signaler les écarts assumés et ce qui n'a pas pu être vérifié sur le rendu.
