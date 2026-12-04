# Lois UX : décider, puis vérifier

Lire les familles pertinentes, pas tout le catalogue. Les noms ci-dessous sont des repères de raisonnement, pas des garanties scientifiques universelles. Les [sources et réserves](sources.md) distinguent les documents fournis des vérifications externes.

## Comprendre et choisir

| Repères | Décision utile | Limite et vérification |
|---|---|---|
| Jakob, modèles mentaux | Reprendre les conventions que ce public connaît ; stabiliser noms, placement et comportements. Lors d’un changement, conserver les repères utiles. | Une convention dépend du domaine et du public. Faire trouver une destination et prédire l’effet d’une commande ; la familiarité ne nécessite pas de copier l’apparence d’un concurrent. |
| Hick–Hyman, charge cognitive, divulgation progressive | Regrouper les choix selon l’intention, donner des libellés distincts, exposer les critères de comparaison et reporter les réglages secondaires. | Moins de choix visibles n’est pas toujours plus simple. Ne pas cacher une fonction nécessaire ou une conséquence de l’engagement. Tester recherche d’un élément connu et exploration sans cible précise. |
| Miller, chunking, reconnaissance | Former des groupes signifiants, garder les valeurs utiles visibles, proposer un récapitulatif et éviter de devoir mémoriser un écran pour utiliser le suivant. | « 7 ± 2 » n’est pas une limite de menus, cartes ou champs. Vérifier que la personne compare, reprend ou corrige sans mémorisation imposée. |
| Paradoxe de l’utilisateur actif, attention sélective, flow | Rendre le premier essai compréhensible, fournir l’aide au moment du besoin et conserver le contexte pendant l’action. | Ne pas exiger la lecture d’un tutoriel pour une commande ordinaire ; garder les avertissements utiles. Essayer le parcours sans explication orale et après interruption. |

Les groupes visuels doivent correspondre à ces groupes de sens : voir [visual-principles.md](visual-principles.md). Une interface dense peut rester appropriée pour une tâche experte si sa structure, ses raccourcis et ses repères sont cohérents.

## Atteindre la bonne cible

**Fitts :** considérer la surface réellement activable, la distance et les voisins, pas seulement la taille de l’icône. Rapprocher une commande de l’objet qu’elle modifie ; donner de l’espace aux actions concurrentes. Séparer les actions destructives des gestes fréquents. Tenir compte du tactile, du pointeur et du clavier ; un placement en bord d’écran n’offre pas le même avantage dans tous ces contextes.

**Vérifier :** activation au premier essai, erreurs sur une cible voisine, nom accessible, focus visible et absence de commande exclusivement au survol. Pour le web, WCAG 2.2, critère 2.5.8 AA : cibles de 24 × 24 pixels CSS ou respect des exceptions documentées, dont l’espacement. Ce seuil n’est ni une taille idéale ni une règle en points pour toutes les plateformes. Consulter le [critère W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) et la recommandation de la plateforme concernée.

## Répondre sans tromper

**Doherty, feedback et flow :** rendre rapidement perceptible la prise en compte d’une action, puis distinguer traitement en cours et résultat confirmé. Le repère historique de 400 ms concerne la réactivité ; il ne garantit pas que tout traitement doit finir dans ce délai. Mesurer le temps jusqu’au premier retour utile et jusqu’au résultat, sur l’appareil et le réseau pertinents.

Utiliser un état de chargement stable ; réserver le pourcentage à une progression mesurable et préciser lorsqu’il s’agit d’une estimation. Si l’avancement est inconnu, l’indiquer. Un résultat optimiste doit pouvoir être réconcilié avec une erreur réelle. Ne pas inventer une barre de progression ni ajouter une attente pour faire croire à un travail plus approfondi.

**Vérifier :** double activation, traitement lent, succès, erreur et résultat inconnu après coupure. L’utilisateur doit savoir s’il peut quitter, corriger ou réessayer. Les détails de reprise sont dans [decision-patterns.md](decision-patterns.md#feedback-progression-et-reprise).

## Répartir la complexité et accepter la saisie

- **Tesler :** faire prendre en charge par le système ce qui peut être déduit de façon fiable ; montrer et permettre de corriger une déduction qui change le résultat. Ne pas retirer une distinction métier nécessaire pour raccourcir le formulaire.
- **Occam, moindre effort :** à capacité et contraintes équivalentes, préférer la solution demandant le moins d’hypothèses et d’effort inutile. Un écran supplémentaire peut être justifié par la compréhension, la comparaison ou la récupération.
- **Postel, adapté à l’interface :** accepter les variations de format sans ambiguïté, par exemple des espaces superflus dans un numéro, puis expliciter le format retenu si nécessaire. Une date ambiguë, une valeur invalide ou un identifiant sensible ne doit pas être silencieusement transformé. La tolérance de saisie ne dispense pas de validation et ne modifie pas les autorisations.

**Vérifier :** saisies réalistes, copier-coller, formats locaux, erreur corrigible sans perte des autres champs. Confirmer que valeurs affichées, valeur envoyée et résultat métier concordent.

## Progresser, reprendre et finir

| Repères | Application proportionnée | Ce qu’il faut observer |
|---|---|---|
| Goal-gradient, endowed progress, Zeigarnik | Montrer les étapes réellement accomplies, sauvegarder un brouillon et rendre la reprise facile. Un préremplissage peut compter si un travail réel a été fait et que cela reste explicite. | Reprise au bon endroit, données conservées, état d’enregistrement exact. Pas de faux avancement, de perte artificielle ni de culpabilisation pour une tâche inachevée. |
| Peak–end, effet esthétique–utilisabilité | Soigner les moments difficiles et la fin : confirmation, résultat obtenu, suite possible. Mesurer séparément agrément perçu et réussite de la tâche. | Une belle finition ne compense pas une erreur persistante ; observer tout le parcours, pas seulement la satisfaction finale. |
| Von Restorff, position sérielle | Distinguer l’information décisive et placer les rappels là où ils servent l’action. | La visibilité et la mémorisation ne garantissent pas la compréhension. Ne pas déplacer mécaniquement tout contenu important au début ou à la fin ; garder les conséquences près de la décision. |
| Fogg : motivation, capacité, sollicitation | Identifier si la tâche est souhaitée, réalisable et proposée au bon moment. Réduire l’effort évitable avant de multiplier notifications et rappels. | Réussite voulue par l’utilisateur, possibilité de refuser ou d’arrêter. Le modèle n’est ni une formule prédictive de conversion ni une justification d’engagement forcé. |

**Pareto et Parkinson :** utiles au mieux comme heuristiques de priorisation et de cadrage. Prioriser à partir des usages, problèmes et coûts observés ; ne pas supposer un ratio 80/20 réel ni raccourcir arbitrairement un délai utilisateur. Garder les parcours rares mais critiques, l’accessibilité et la récupération.

## Utilisation dans une recommandation

Exemple : « Les membres perdent leurs filtres en revenant d’une fiche » → conserver filtres et position → réduire la mémorisation et soutenir la reprise → vérifier aller/retour avec résultats asynchrones et après modification des filtres.

Le constat et le test sont nécessaires ; ajouter « Miller » à la recommandation est facultatif. Ne pas affirmer que des utilisateurs ont hésité si seul le code ou une capture a été examiné.
