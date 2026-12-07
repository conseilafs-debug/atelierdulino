# L'Atelier du Lino

Site editorial statique pour l'apprentissage de la linogravure, realise avec Astro. Branche de travail : `developpement-site-lino`.

## Installation locale

Node.js 22 recommande.

```bash
npm install
npm run dev
npm run build
```

Le dossier `dist/` est genere par `npm run build`.

## Deploiement (uniquement apres validation explicite)

1. Verifier que la compilation sur GitHub Actions est reussie.
2. Renseigner les informations legales et l'adresse de contact dans `src/data/site.js`.
3. Definir `PUBLIC_SITE_URL` vers l'URL de production reelle (ne pas conserver `example.com`).
4. Publier la branche choisie uniquement apres validation.
5. Connecter GitHub a Cloudflare Pages, preset Astro, commande `npm run build`, dossier `dist`.
6. Verifier toutes les pages en ligne, robots.txt, sitemap.xml, balises canonical et les comportements mobiles.

**Aucun deploiement automatique n'est configure dans ce depot.** Le workflow GitHub Actions ne fait que compiler et tester les fichiers ; il ne publie rien.

## Articles

Les quinze guides sont dans `src/content/articles/`. Chaque fichier Markdown possede un titre, une description, une categorie, un ordre, une illustration et des liens associes.

## Affiliation

Identifiant : `amalys-21`. Aucun lien produit n'est actif tant que les fiches et ASIN n'ont pas ete verifies. Les prix, avis et disponibilites ne doivent jamais etre inventes.

## Publication

Cette version est une base de travail : redaction a approfondir, verification editorial/SEO et mentions legales a finaliser avant la mise en ligne.
