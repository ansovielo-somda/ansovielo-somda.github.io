---
name: avoid-web-design-slop
description: Détecter et éliminer les choix génériques, répétitifs ou mal exécutés dans les sites web et interfaces. Toujours utiliser conjointement avec selfmade-web-designer pour toute conception, direction artistique, audit, amélioration ou implémentation de site, landing page, interface, design system, UX/UI, branding visuel ou travail de conversion. Utiliser aussi avant livraison d’un frontend pour contrôler les layouts, composants, couleurs, typographies, animations, interactions et bugs visuels qui donnent un rendu artificiel ou préfabriqué.
---

# Avoid Web Design Slop

## Agir comme couche de contrôle

Éliminer le design générique sans remplacer la direction artistique. Rechercher une idée propre au produit, une exécution cohérente et une interface fiable. Traiter les anti-patterns comme des alertes contextuelles, pas comme une liste d’interdictions mécaniques.

Respecter cet ordre de décision :

1. instruction explicite de l’utilisateur ;
2. accessibilité, compréhension et fonctionnement ;
3. contexte de marque, produit et audience ;
4. direction définie par `selfmade-web-designer` ;
5. heuristiques anti-slop de ce skill.

## Charger le skill compagnon

Si `selfmade-web-designer` n’a pas encore été chargé pour la demande en cours, lire une seule fois `../selfmade-web-designer/SKILL.md` et les références qu’il exige. Ne pas relancer le chargement depuis le skill compagnon.

Répartir les rôles ainsi :

- utiliser `selfmade-web-designer` pour choisir la direction, la star visuelle, le système et la structure de conversion ;
- utiliser ce skill pour challenger les automatismes, renforcer la signature et effectuer le contrôle qualité final.

Si le compagnon est introuvable, poursuivre avec ce skill et signaler brièvement l’absence au lieu d’inventer ses règles.

## Suivre le workflow anti-slop

1. **Comprendre avant de corriger.** Identifier la marque, l’offre, l’audience, l’action principale, la stack, les contraintes et les références. Distinguer les choix demandés des choix par défaut.
2. **Formuler une thèse visuelle.** Résumer en une phrase le monde à construire et la raison pour laquelle il appartient à ce produit. Refuser toute palette, police ou structure choisie uniquement parce qu’elle paraît « premium », « tech » ou « moderne ».
3. **Définir la signature.** Choisir un artefact focal spécifique, puis aligner l’atmosphère, la profondeur, la typographie, la silhouette, la navigation et les détails réels autour de lui. Conserver uniquement les éléments qui servent ce système.
4. **Scanner les automatismes.** Lire [references/anti-pattern-catalog.md](references/anti-pattern-catalog.md). Repérer les combinaisons de composants, layouts, couleurs, polices et animations qui pourraient être transplantées sans changement dans un autre projet.
5. **Remplacer avec intention.** Pour chaque problème retenu, préciser quoi supprimer ou modifier, pourquoi il paraît générique ou fragile et comment le reconstruire à partir du brief. Ne pas remplacer un cliché par un autre.
6. **Vérifier l’implémentation.** Contrôler le contenu visible par défaut, les contrôles réellement fonctionnels, le contraste, le focus, la réduction du mouvement, les alignements, le centrage, les découpes, les débordements, le responsive et les performances.
7. **Tester dans le rendu réel.** Examiner les tailles de viewport pertinentes et actionner les contrôles avec un vrai clic ou clavier. Ne pas valider uniquement à partir du code ou d’une intuition.
8. **Faire la passe de livraison.** Lire [references/release-checklist.md](references/release-checklist.md), corriger les défauts constatés, puis refaire les vérifications touchées par les corrections.

## Adapter la réponse à la mission

- Pour une **conception**, intégrer les garde-fous dès la direction créative au lieu de les appliquer après coup.
- Pour un **audit**, partir de preuves observables et classer les problèmes par impact. Éviter de condamner un motif isolé sans examiner son rôle et son exécution.
- Pour une **implémentation**, préserver l’architecture et les primitives accessibles du projet, puis art-diriger leur apparence. Ne pas ajouter une dépendance uniquement pour reproduire une tendance.
- Pour une **question ciblée**, répondre directement sur la zone concernée sans dérouler tout le catalogue.

## Produire des recommandations actionnables

Pour chaque constat important, donner :

- le **signal observé** ;
- le **risque** pour l’identité, l’usage ou la qualité ;
- la **correction précise** ;
- le **critère de vérification** dans le rendu final.

Classer les constats en priorité haute, moyenne ou basse. Réserver la priorité haute aux défauts de fonctionnement, d’accessibilité, de lisibilité, de responsive, de crédibilité ou de composition majeure.

Pour une mission complète, terminer par une section `Contrôle anti-slop` qui résume les automatismes écartés, les vérifications effectuées et les points restant à confirmer. Omettre cette section uniquement si elle alourdirait une réponse ciblée.

## Garder le bon équilibre

- Ne pas confondre sobriété et absence d’idée.
- Ne pas empiler toutes les techniques « premium » disponibles.
- Ne pas supprimer tous les icônes, cartes, gradients, ombres ou animations par principe ; exiger qu’ils soient justifiés et exécutés avec soin.
- Ne jamais inventer un client, un logo, une métrique, une citation, une certification ou une fonctionnalité.
- Reprendre le langage d’une référence sans copier son contenu, sa composition ou ses données.
- Vérifier l’état actuel et la compatibilité d’une bibliothèque avant de recommander son installation.
- Préférer une interface statique complète à une animation susceptible de masquer le contenu.
