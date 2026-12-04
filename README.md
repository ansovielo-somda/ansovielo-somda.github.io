# Portfolio d'Ansovielo Christopher SOMDA

Site en ligne : https://ansovielo-somda.github.io/

Site statique Next.js (React, Tailwind CSS), publié sur GitHub Pages à chaque push sur `main`.

## Modifier le contenu

Tout le texte du site (présentation, recherche, prix, expériences, formation, contacts, lien du CV) se trouve dans un seul fichier : [`content/profile.ts`](content/profile.ts).

Les couleurs et les polices sont définies dans [`app/globals.css`](app/globals.css). Les images (portrait, favicon, image de partage) se régénèrent avec `npm run images` à partir de [`assets/source/`](assets/source/).

```bash
npm install
npm run dev     # aperçu sur http://localhost:3000
npm test        # tests
npm run build   # site statique dans out/
```

## Modifier le site avec Claude

Le dossier [`.claude/skills/`](.claude/skills/) contient les cinq skills utilisés pour construire le site :

| Skill | Rôle |
| --- | --- |
| `selfmade-web-designer` | Direction artistique, système visuel, structure de page |
| `avoid-web-design-slop` | Chasse aux choix génériques et contrôle du rendu avant livraison |
| `ui-ux-product-design` | Parcours, interactions, lisibilité, lois UX appliquées |
| `ui-ux-laws` | Lois UX et principes de composition, avec une check-list à passer sur le rendu avant de livrer |
| `ub-mode` | Méthode de développement : tests d'abord, petites étapes, code propre |

**Avec Claude Code** : ouvrir Claude Code dans le dossier du projet. Les skills de `.claude/skills/` sont chargés automatiquement, sans installation.

**Avec l'application Claude ou claude.ai** : compresser chaque dossier de skill en ZIP (le dossier entier, avec son `SKILL.md`) et l'importer dans la section Skills des paramètres.

Exemple de demande : « Ajoute ma nouvelle publication à la section Research, avec selfmade-web-designer et avoid-web-design-slop pour garder le style du site. »

`ub-mode` s'appuie sur trois outils de Robert C. Martin : [crapper](https://github.com/unclebob/crapper), [dryer](https://github.com/unclebob/dryer) et [mutator](https://github.com/unclebob/mutator). Sans eux, Claude applique la méthode mais saute ces mesures.
