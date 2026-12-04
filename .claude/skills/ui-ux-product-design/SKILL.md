---
name: ui-ux-product-design
description: >-
  Concevoir, améliorer ou auditer les parcours, interactions et la lisibilité d’une interface web ou mobile. Traduire les lois UX et principes de composition en décisions contextualisées et vérifiables : navigation, formulaires, choix, hiérarchie, états et retours d’action. Compléter selfmade-web-designer et avoid-web-design-slop pour la conception visuelle, sans imposer une refonte à une correction ciblée.
---

# UI/UX Product Design

Concevoir une interface qui permet au public visé d’accomplir sa tâche dans son contexte réel. Transformer chaque recommandation importante en comportement observable et en critère de vérification.

## Répartir les responsabilités

- Prendre en charge tâches, parcours, architecture de l’information, contrôles, états, microcopie et validation des comportements.
- Pour une mission de conception, audit ou implémentation visuelle, lire une fois `../selfmade-web-designer/SKILL.md` s’il est disponible. Il charge déjà `avoid-web-design-slop`. Réutiliser leur brief, leur système visuel et leurs vérifications ; ne pas relancer leur chargement.
- Confier à Selfmade l’expression visuelle ; au compagnon anti-slop le contrôle des automatismes et du rendu. Conserver un seul livrable et une seule liste de priorités.
- Charger un compagnon n’élargit pas la mission : pour une correction visuelle locale, appliquer ses critères pertinents sans imposer une exploration de marque, trois variantes ou un livrable de direction artistique complet.
- Si les compagnons sont absents, appliquer les présentes règles et signaler simplement cette limite. Pour une question UX étroite, traiter la zone concernée sans imposer variantes artistiques ni recherche complète.

## Partir de l’usage

Reprendre le contexte disponible : public, tâche, appareil, fréquence, connaissances, contraintes et résultat attendu. Distinguer faits, hypothèses et questions susceptibles de modifier la solution.

Identifier le premier bénéfice concret, les décisions nécessaires et l’endroit où l’utilisateur peut hésiter ou échouer. Une inscription terminée ou un clic ne prouve pas que ce bénéfice a été obtenu.

Pour une création, esquisser le parcours critique et ses alternatives avant les finitions. Pour une amélioration, examiner d’abord le parcours existant et conserver ce qui fonctionne. Prototyper les interactions dont la logique reste incertaine ; adapter la fidélité et la recherche à cette incertitude.

Repérer ce qui relève de l’identité existante, d’une contrainte produit ou d’une préférence explicitement donnée. Une référence pédagogique explique un mécanisme ; sa palette, sa grille de cartes ou son style ne constituent pas une nouvelle direction artistique à appliquer au produit.

## Mobiliser les principes utiles

Partir d’une difficulté observée ou d’un risque du parcours, puis choisir les principes qui éclairent la décision. Distinguer résultat de recherche contextualisé, heuristique de conception et exigence d’accessibilité. Le nom d’une « loi » ne prouve ni un problème ni l’efficacité d’une solution.

- Pour choix, mémoire, cibles, feedback, complexité ou reprise, lire les sections utiles de [ux-laws-in-practice.md](references/ux-laws-in-practice.md).
- Pour hiérarchie, Gestalt, composition, typographie, contraste ou mouvement, lire [visual-principles.md](references/visual-principles.md), en complément du système visuel des compagnons.
- Pour vérifier provenance, limites ou chiffres des documents, consulter [sources.md](references/sources.md). Ne pas charger toutes les références pour une question étroite.

Ne pas imposer sept options, un délai universel de 400 ms, une proportion dorée ou une répartition 80/20. Comparer l’effort réel des solutions : masquer une option, ajouter un écran ou réduire le nombre de clics peut déplacer la difficulté. Ne pas empiler des lois pour justifier un goût personnel.

## Définir les comportements

Pour les interactions déterminantes, préciser : déclencheur, préconditions, choix ou valeur, effet, retour perceptible, puis possibilité de corriger ou de reprendre.

- Organiser informations et emphase autour de la prochaine décision. Distinguer action dominante, alternatives utiles et fonctions avancées.
- Choisir le contrôle selon l’intention : valeur précise, ajustement, sélection unique ou multiple, plage, minimum ou valeur exacte. Les exemples de [decision-patterns.md](references/decision-patterns.md) servent aux formulaires, filtres, onboarding et parcours commerciaux.
- Définir les états pertinents : initial, vide, chargement, succès, erreur, indisponibilité, permission ou reprise. Ne pas ajouter des états sans besoin réel.
- Prévenir les erreurs prévisibles ; indiquer comment les corriger et préserver la saisie utile. Pour une action difficilement réversible, rendre ses conséquences compréhensibles avant l’engagement.
- Donner des libellés qui annoncent l’action ou la destination réelle. Afficher prix, conditions et conséquences au moment où ils deviennent nécessaires pour décider.
- Décrire ce qui se réorganise sur petit écran, avec texte long, clavier affiché ou zoom. Préserver la tâche et les données nécessaires à la décision.

## Arbitrer avec les compagnons

Préserver les conventions d’interaction utiles. Porter la différence dans la marque, le contenu et le soin d’exécution ; une commande familière n’est pas générique par défaut.

La star visuelle peut être la donnée, le produit ou la tâche elle-même. Elle ne doit pas rendre la prochaine action ambiguë. Les variantes artistiques peuvent partager le même parcours lorsque celui-ci est déjà établi.

Choisir les moments émotionnels dans le parcours : attente compréhensible, progrès réel, réussite ou reprise après erreur. Adapter leur intensité à l’usage ; une animation ne doit pas imposer une attente ni masquer l’état du système. Une tâche accomplie doit pouvoir se terminer clairement.

Traiter les vidéos, synthèses et planches pédagogiques comme des références contextualisées. Ne pas universaliser une grille, un nombre de clics, une longueur d’onboarding, un taux de conversion ou une recette visuelle. Les origines et arbitrages sont indiqués dans [sources.md](references/sources.md).

## Vérifier et livrer

Évaluer le résultat utilisateur : tâche accomplie, compréhension, erreurs, temps ou effort, satisfaction. Choisir les mesures pertinentes ; les métriques commerciales peuvent compléter cette évaluation.

Pour chaque changement important, fournir **constat → décision → raison → vérification**. Nommer les compromis et les hypothèses encore ouvertes.

Vérifier ensemble compréhension et exécution : regroupements lisibles, action repérable et atteignable, choix compréhensibles, état fidèle au système, retour ou reprise possible. Examiner le rendu avec le vrai contenu, ses longueurs extrêmes et les états pertinents ; une composition élégante à vide ne valide pas ces comportements. Ne déclarer une préférence utilisateur qu’après l’avoir recueillie : en entretien ou en test, ne pas orienter la question pour confirmer la loi choisie.

Si une interface exécutable est disponible, parcourir les scénarios critiques dans le rendu réel et partager ces vérifications avec le contrôle anti-slop : succès, erreur utile, retour ou reprise, clavier et tailles pertinentes. Décrire ce qui a effectivement été testé. Une revue heuristique, un prototype et un test avec utilisateurs sont trois preuves différentes.

Appliquer en priorité les instructions de l’utilisateur, l’accessibilité et le fonctionnement, puis les besoins du public et la marque. Ne pas inventer recherche, mesure, progrès, preuve sociale ou test réussi. Présenter tout gain attendu comme une hypothèse tant qu’il n’est pas mesuré.
