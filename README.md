# Vamp

![Vamp](icons/logo.svg)

Play chord progressions with your fingers, save them, and send them to your MIDI controller.
A vamp is a short chord progression repeated in a loop.

## Contenu

| Fichier | Rôle |
| --- | --- |
| `index.html` | L'appli complète |
| `sw.js` | Mode hors connexion |
| `manifest.webmanifest`, `icons/` | Icône et installation sur l'écran d'accueil |
| `netlify.toml`, `package.json`, `netlify/functions/library.mjs` | Seulement pour Netlify : synchro de la bibliothèque par compte Google |

Sans compte, tout reste sur l'appareil (bibliothèque comprise). Avec un compte (version Netlify), la bibliothèque se retrouve sur le téléphone et sur l'ordinateur.

## Mettre en ligne sur GitHub Pages (sans compte)

1. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
2. Sur l'iPhone, ouvre l'adresse GitHub Pages dans Safari → Partager → Sur l'écran d'accueil.

## Mettre en ligne sur Netlify (avec la connexion Google)

1. Crée un compte sur netlify.com (gratuit), en te connectant avec GitHub.
2. Add new project → Import an existing project → GitHub → choisis le dépôt `Vamp`, branche `main`.
   Laisse la commande de build vide : `netlify.toml` dit déjà tout. Lance le déploiement.
3. Dans le projet : Identity → Enable Identity.
4. Identity → Registration : « Open » (chacun peut créer son compte) ou « Invite only » (seulement les personnes que tu invites).
5. Identity → External providers → Add provider → Google. Si Netlify propose sa configuration par défaut, prends-la.
6. Rien à faire pour le stockage (Netlify Blobs est déjà prêt).
7. Sur l'iPhone, ouvre l'adresse `….netlify.app` dans Safari → Partager → Sur l'écran d'accueil.
   Puis bibliothèque (icône dossier en haut) → Sign in.

## Le boîtier (MIDI contrôleur)

- Ordinateur (Chrome ou Edge) : « Send to controller » demande une fois le disque du boîtier, puis écrit dans son dossier `IMPORT`. « Load from controller » lit ses fichiers `.mid`.
- iPhone : « Send to controller » ouvre le menu de partage → « Enregistrer dans Fichiers » → le boîtier → `IMPORT`. « Load from controller » ouvre l'app Fichiers.
- Format des fichiers : `FORMAT_SUITES.md` dans le dépôt du boîtier.

## Mettre à jour

Remplace les fichiers, puis change `VERSION` en haut de `sw.js` (par exemple `vamp-v16`).
