# Principes visuels au service de la tâche

Les sept planches fournies expliquent des relations visuelles. Elles ne prescrivent ni palette, ni typographie, ni grille de cartes pour le produit. Utiliser les principes utiles dans l’identité choisie avec Selfmade, sans imposer une refonte à une correction locale.

## Hiérarchie, emphase et poids visuel

Définir ce qui doit être compris en premier, ce qui soutient la décision et ce qui est secondaire. Distribuer taille, contraste, graisse, position et espace pour matérialiser cet ordre. Un point focal peut être une donnée, une image, un résultat ou une action ; ce n’est pas obligatoirement un gros bouton.

**Vérifier :** ordre de lecture perceptible avec le vrai contenu, action ou information principale identifiable, niveaux secondaires lisibles. Ne pas rendre tout le premier paragraphe géant pour fabriquer une hiérarchie ; utiliser titre, résumé et texte selon leur rôle. Si plusieurs éléments dominent, vérifier que leur concurrence est justifiée par la tâche.

## Regroupement, unité et Gestalt

| Principe | Traduction dans l’interface | Contrôle |
|---|---|---|
| Proximité | Rapprocher libellé, champ, aide et erreur ; laisser davantage d’espace entre groupes qu’à l’intérieur d’un groupe. | Le rattachement reste évident après retour à la ligne et sur petit écran. |
| Similarité, répétition, unité | Donner aux mêmes rôles une forme et un comportement cohérents. Réutiliser tokens, composants et états. | Deux contrôles ressemblants n’annoncent pas des actions incompatibles ; un élément décoratif ne ressemble pas à un bouton. |
| Région commune | Utiliser un fond ou une limite lorsque le groupe a une relation réelle. | La limite clarifie la structure ; ne pas entourer chaque fragment d’une carte ou multiplier les cartes imbriquées. |
| Connexité, continuation, lignes | Relier explicitement les étapes ou éléments réellement associés et soutenir l’ordre de lecture. | Les lignes n’inventent pas une dépendance et les relations restent intelligibles sans décor. |
| Figure–fond, Prägnanz | Détacher le contenu de son fond et privilégier des formes rapidement reconnaissables. | Une forme ambiguë n’est pas le seul moyen de comprendre une commande ; ombre et texture ne dégradent pas la lisibilité. |

## Composition, équilibre et rythme

- **Grille, alignement, layout :** choisir des axes qui reflètent la structure du contenu. Utiliser l’alignement optique pour icônes, formes irrégulières et titres lorsque l’alignement géométrique paraît faux ; conserver une règle reproductible.
- **Équilibre :** distribuer les masses selon taille, contraste, densité et position. Symétrie, asymétrie et disposition radiale sont des options, pas des niveaux de qualité. Une composition asymétrique peut rester stable.
- **Échelle, proportion et divisions :** dimensionner les éléments selon leur rôle, leur contenu et l’écran. Le nombre d’or et la règle des tiers sont des essais de composition facultatifs, pas des preuves de beauté ou d’utilisabilité. Ne pas forcer un ratio qui coupe le texte ou réduit une cible.
- **Rythme, répétition et motif :** réutiliser des intervalles, des structures et des styles pour rendre l’ensemble prévisible ; créer une variation lorsqu’un changement de sens le justifie.
- **Variété et juxtaposition :** employer les différences pour distinguer des contenus ou créer un accent. Une variation aléatoire de contrôles, d’ordre ou de position gêne l’apprentissage ; réserver le hasard à un contenu ou effet pertinent qui ne déstabilise pas la tâche.
- **Espace négatif :** séparer et regrouper intentionnellement. Une grande zone vide ne remplace pas une hiérarchie, et densité ne signifie pas désordre.

**Vérifier :** alignements et groupes avec texte court et long, données absentes, largeur réduite et zoom. Préserver un ordre de lecture et de focus cohérent avec la composition ; un déplacement visuel en CSS ne doit pas rendre la navigation incohérente.

## Typographie, couleur et contraste

Choisir les rôles typographiques avant les tailles : titre, section, texte, métadonnée, commande. Ajuster graisse, interligne, longueur de ligne et hauteur d’x à la police et au contenu réels. Vérifier les accents, caractères proches, chiffres et troncatures ; le crénage optique concerne surtout les grands titres, pas une retouche arbitraire de chaque texte.

Utiliser couleur et contraste pour distinguer fonctions et états, avec texte, forme ou icône lorsque le sens est nécessaire. Ne pas conclure qu’une couleur inspire universellement confiance, urgence ou calme : public, culture, marque et contexte changent son interprétation. Vérifier les contrastes selon les critères d’accessibilité applicables, y compris les états de focus, erreur et sélection ; un contrôle visuel en niveaux de gris ne remplace pas ces mesures.

**Vérifier :** lecture sur petit écran, zoom et agrandissement du texte, contenu réel, état sélectionné reconnaissable sans couleur seule. Ne pas attribuer à une police ou une palette un gain de conversion non mesuré.

## Profondeur, texture et mouvement

Profondeur, perspective, superposition et texture peuvent signaler une surface ou soutenir l’identité ; elles ne doivent pas créer une fausse possibilité d’interaction. Utiliser ombre et relief pour une relation utile, sans surcharger chaque composant.

Distinguer le **mouvement du regard** produit par la composition de l’**animation temporelle**. Une transition peut expliquer continuité, déplacement ou changement d’état ; elle ne doit pas cacher le résultat, déplacer la cible sous le pointeur ni retarder une action terminée. Respecter la réduction du mouvement et conserver une compréhension équivalente sans animation.

**Vérifier :** stabilité pendant chargement et interaction, absence de dépendance à l’animation pour comprendre, lisibilité des superpositions et performance sur l’appareil pertinent.

## Itérer sans appliquer tout le poster

Comparer les variantes sur le problème qu’elles tentent de résoudre, en conservant les mêmes contenus et contraintes quand cela aide l’évaluation. Une inspection à distance sert à lire les masses ; un zoom sert à contrôler les détails. Aucun des deux ne remplace l’essai de la tâche.

Les intitulés « quality », « iteration », « Y-axis » et « zoom » de la planche A–Z sont des rappels de pratique ou des angles de contrôle, pas des lois indépendantes. Les regrouper avec les décisions correspondantes. Présenter les constats, les corrections et les limites vérifiées, sans donner un score scientifique à la beauté.
