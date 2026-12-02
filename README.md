# Portfolio — Esso-wazam Godson PATAM

Portfolio personnel de **Godson PATAM**, développeur full-stack à Lomé (Togo).

Site vitrine simple et responsive : page unique, texte noir sur fond clair, photo, projets,
services et contact. Pas de surcharge visuelle — l'essentiel, lisible et rapide.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Framer Motion
- lucide-react

## Lancer le projet

Prérequis : [Node.js](https://nodejs.org/) 20 ou plus récent.

```bash
npm install
npm run dev
```

Puis ouvrir **http://localhost:5173**.

> Si le port 5173 est déjà utilisé : `npm run dev -- --port 5174`

## Construire la version de production

```bash
npm run build
npm run preview
```

Le dossier `dist/` contient le site prêt à être hébergé.

## Où modifier le contenu

Tout le contenu personnel est centralisé dans `src/data/profile.ts` :

- `profile` : nom, rôle, phrase d'accroche, bio, email, localisation.
- `socials` : LinkedIn, GitHub, YouTube, Facebook, Instagram, TikTok.
- `projects` : projets, descriptions, tags, liens et captures.
- `services` : les 4 blocs de services.

### Remplacer les images

| Fichier | Usage |
| --- | --- |
| `public/photo-godson.jpg` | Portrait (section d'accueil) |
| `public/projects/*.jpg` | Aperçus des projets (format 1200 × 900 conseillé) |
| `public/CV_Esso-wazam_Godson_PATAM.pdf` | CV téléchargeable |

Pour un nouveau projet : ajouter la capture dans `public/projects/`, puis une entrée dans
`projects` avec `image: '/projects/mon-image.jpg'`.

## Structure du projet

```text
portfolio-godson/
├─ public/
│  ├─ photo-godson.jpg
│  ├─ CV_Esso-wazam_Godson_PATAM.pdf
│  ├─ favicon.svg
│  └─ projects/            # captures des projets
├─ src/
│  ├─ components/          # navbar, footer, liens sociaux, animations, icônes
│  ├─ data/profile.ts      # tout le contenu
│  ├─ lib/motion.ts        # courbes d'animation
│  ├─ sections/            # Hero, About, Projects, Services, Contact
│  ├─ App.tsx
│  ├─ index.css            # thème Tailwind
│  └─ main.tsx
├─ index.html
└─ vite.config.ts
```

## Déploiement

### Vercel

Importer le dépôt sur Vercel : Vite est détecté automatiquement
(build `npm run build`, output `dist`).

### Netlify

- Build command : `npm run build`
- Publish directory : `dist`

## Accessibilité & performances

- Navigation clavier, lien « Aller au contenu » et `:focus-visible` soignés.
- Respect de `prefers-reduced-motion`.
- Contrastes élevés et taille de texte minimale de 11 px.
- Aucun débordement horizontal de 320 px à 1440 px.
- Textes alternatifs sur les images et libellés ARIA sur les liens sociaux.

---

© 2026 Esso-wazam Godson PATAM — Lomé, Togo.
