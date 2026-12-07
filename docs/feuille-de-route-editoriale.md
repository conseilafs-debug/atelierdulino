# Feuille de route éditoriale — L'Atelier du Lino

Document interne : planification, pas d'engagement de trafic ni de revenus.

## Phase 1 — 15 guides existants
Guides d'entrée dans la discipline, choix du matériel, premiers gestes, impression manuelle, entretien et projets textiles. Contrôler les sources, les faits et les éventuelles répétitions avant publication.

## Phase 2 — atteindre 35 guides
Écrire uniquement après analyse des intentions de recherche réelles et des articles déjà présents :

- Gouges : tenue de la main, entretien des lames, taille des profils, outil pour grands fonds.
- Plaques : choisir un format, préserver les petits reliefs, conservation d'une plaque, erreurs de transfert.
- Papier : papier lisse ou texturé, papier fin en impression manuelle, repérage des feuilles, stockage des tirages.
- Encres : comprendre l'opacité, corriger les aplats, organiser un plan d'encrage, nettoyer suivant la formulation.
- Pression : frottage régulier, défauts de transfert, maintien du papier, épreuves successives.

## Phase 3 — atteindre 60 guides
Ouvrir des séries complémentaires :
- Motifs et composition : motifs géométriques, hachures, silhouettes, caractères et inversion.
- Couleur : superposition, plaques multiples, repérage, tirages par réduction.
- Petits projets : cartes, étiquettes, marque-pages, papier cadeau, carnets et petites affiches.
- Atelier : rangement, protection du plan de travail, sécurité des gouges, petits espaces et transport des outils.

## Phase 4 — atteindre 100 guides, seulement si les sujets le justifient
Approfondir les difficultés réellement observées dans les retours des lecteurs, les questions de recherche et les performances de Search Console. Ne pas publier des variations de titre qui couvrent la même intention.

### Critères d'acceptation d'un nouveau sujet
1. Le besoin du lecteur est distinct d'une page existante.
2. L'article peut apporter une méthode, un choix ou une explication concrète.
3. Les sources techniques peuvent être vérifiées.
4. Les liens internes utiles sont identifiables.
5. Le sujet peut être documenté sans faux tests ni données inventées.

### Inventaire de produits avant affiliation
Dans `src/data/products.js`, ne renseigner une référence qu'après contrôle réel sur Amazon.fr. Consigner ASIN, nom exact, usage, date de vérification et lien de la fiche. Ne pas intégrer les prix ou notes statiques. Conserver une trace de la date de contrôle. Les commissions sont variables et doivent être vérifiées dans les conditions en vigueur du Programme Partenaires.

### Avant publication
- Contrôler chaque URL externe et l'adéquation des sources aux affirmations.
- Relire les 15 contenus et contrôler les éventuelles répétitions.
- Compléter les mentions légales et le moyen de contact.
- Vérifier le domaine canonique réel dans la configuration.
- Faire une revue manuelle de l'interface mobile, du clavier et des contrastes.
- Exécuter `npm run build` et `node scripts/prepublish-audit.mjs` après configuration.
- Obtenir l'accord explicite de l'utilisateur avant toute publication.
