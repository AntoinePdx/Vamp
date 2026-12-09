# Vamp — notes pour Claude

Web app (PWA) pour composer avec des suites d'accords, sur iPhone et sur ordinateur. Hébergée sur GitHub Pages et, pour la synchro par compte, sur Netlify. Installée via Safari → « Sur l'écran d'accueil ».

## Ce que fait l'app
- Choix d'un style (10 : R&B, Neo-soul, Gospel, Jazz, Bossa / Disco, House, Amapiano, City pop, Lo-fi, en 2 rangées de 5), d'une tonalité (12 notes) et d'un mode (Maj / Min).
- Une suite de 1 à 12 accords (pads bleus numérotés, 4 par rangée ; plus bas au-delà de 4) + 12 autres accords du style en dessous.
- On **tient** un pad pour jouer l'accord, on relâche pour l'arrêter. Pas de séquenceur ni de lecture auto : c'est voulu.
- « Generate » tire une nouvelle suite de 4 accords du même style et du même mode : une suite écrite à la main (environ 3 fois sur 10) ou une suite fabriquée par le générateur. Les accords verrouillés (places 1 à 4) restent à leur place.
- Boutons « ← » et « → » dans la barre : reviennent à la suite d'avant / d'après (Generate, échange, déplacement, ajout, retrait, dé, changement de style, de mode, chargement depuis la bibliothèque). Toute nouvelle modification efface les « → ». Historique en mémoire seulement. Generate évite aussi les suites déjà vues (celle du départ comprise).
- Bouton « Edit » (sous les tuiles son, au-dessus de la suite) : un accord de la suite est toujours choisi (entouré) ; en entrant, le dernier joué, sinon le 1er. On en touche un autre pour le choisir. En dessous, la liste devient « Replace chord N · best fits first » : l'accord qui est à cette place (en tête, entouré), puis les accords du style qui vont bien entre ses deux voisins, les meilleurs d'abord (`slotChoices`). On en touche un : il **remplace** l'accord choisi (au relâcher, on l'entend tant qu'on tient). La liste ne bouge pas tant que les voisins ne changent pas : on en essaie plusieurs et on revient à celui du départ. En sortant (Done), les 12 autres accords sont recalculés. On peut aussi **glisser** un pad de la suite vers une autre place (l'ordre change), un accord du dessous sur une place (il la remplace) ou juste après le dernier (ajout) ; au doigt, on tient un instant avant de glisser (un geste rapide fait défiler la page). Cadenas en haut à droite des pads 1 à 4 : garde l'accord pour Generate (un accord déplacé garde son cadenas). Barre Suggest / Add / Remove sous la suite : Suggest (dé) remplace l'accord choisi par un autre du style qui s'enchaîne avec ses voisins (on l'entend tant qu'on tient le bouton), Add ajoute après lui un accord qui s'enchaîne bien des deux côtés (`bestFit`, à changer ensuite dans la liste), Remove le retire (le suivant reste choisi). Tuile « Other chord… » après les accords du dessous : n'importe quel accord (fondamentale, couleur, basse), même hors du style.
- À gauche du bouton Edit : le nom de la suite quand elle vient de la bibliothèque, « Saved » ou « Edited » (et un point sur Save) ; un appui ouvre la bibliothèque.
- Un doigt posé sur un pad pour faire défiler la page : le son est coupé net et l'écran revient comme avant.
- En haut : l'accord joué en grand + ses notes. À droite, 4 tuiles son : Sound (menu Juno / Rhodes / Orgue / Cordes / Pluck), FX (chorus), Filter, Release.
- Bloc style + tonalité repliable via une ligne de résumé (Hide / Edit), état mémorisé. À sa droite, le bouton de la bibliothèque (dossier).
- « Save » (barre du bas) : nom par défaut (« Neo D 3 ») modifiable, 12 caractères ASCII au plus (comme le boîtier), puis Save to library (ou Entrée) / Send to controller / Share MIDI. Une suite déjà dans la bibliothèque (mêmes notes) n'est pas ajoutée deux fois.
- Feuilles (Save, Library, Other chord) : elles glissent depuis le bas ; sur téléphone, on les ferme aussi en tirant leur poignée vers le bas.
- **Ordinateur** : la rangée des chiffres du clavier joue les 12 accords de la suite, la rangée du dessous (A Z E R T Y… / Q W E R T Y…) les 12 du dessous, en tenant la touche (`e.code` : place de la touche, quelle que soit la langue du clavier ; nom de la touche en bas à droite des pads, seulement avec une souris). Survol des pads et boutons à la souris. À partir de 1040 px de large : la bibliothèque toujours ouverte dans la colonne de gauche, sous le style et la tonalité ; 6 accords du dessous par rangée.
- Bibliothèque : liste des suites, charger, renommer, supprimer (deux appuis), envoyer une suite ou toutes au boîtier, « Load from controller » (lit les .mid du boîtier ou n'importe quel .mid). On peut aussi glisser des .mid sur la page (ordinateur).
- Compte (version Netlify seulement) : « Sign in » avec Google, la bibliothèque se retrouve sur tous les appareils.
- La suite en cours est gardée d'une ouverture à l'autre. Message « New version ready » quand une mise à jour arrive. L'écran reste allumé pendant qu'on joue.
- Interface en anglais. L'option de notation « Do Ré Mi » reste en français.

## Le boîtier (MIDI contrôleur de l'utilisateur, dépôt AntoinePdx/MidiControlW)
- Format d'échange : `FORMAT_SUITES.md` du dépôt du boîtier. Fichier MIDI type 1 : piste 1 = nom de la suite (FF 03, 12 caractères), tempo, mesure, un marqueur FF 06 par accord (nom court ASCII, 8 caractères, `b` et `#`) ; piste 2 = accords, canal 1 ; piste 3 = basse, canal 2 ; une mesure par accord.
- Vamp ajoute une armure (FF 59) et un texte « Vamp style=… » (FF 01) : le boîtier les ignore, Vamp s'en sert pour retrouver tonalité, mode et style à l'import.
- Le boîtier apparaît comme une clé USB. Vamp dépose les suites dans son dossier `IMPORT` et lit les .mid du dossier choisi et de ses sous-dossiers (sauf `IMPORT`). Ordinateur (Chrome, Edge) : File System Access (`showDirectoryPicker`, dossier mémorisé dans IndexedDB). iPhone : menu de partage → « Enregistrer dans Fichiers », et sélecteur de fichiers pour lire. Pas de Web MIDI sur iPhone.
- Le firmware n'a pas encore cette partie (import par clé USB, suites de plus de 7 accords) : ne pas modifier le dépôt du boîtier sans qu'on le demande.

## Fichiers
- `index.html` : toute l'app (HTML + CSS + JS vanilla dans une IIFE).
- `sw.js` : service worker (hors connexion, cache puis mise à jour en arrière-plan ; ne touche jamais `/.netlify/` ni `/api/`).
- `manifest.webmanifest`, `icons/` : installation et icônes. Logo : 5 notes sur une portée qui dessinent un V.
- `.nojekyll` : pour GitHub Pages.
- `netlify.toml`, `package.json`, `netlify/functions/library.mjs` : seulement pour Netlify (fonction de synchro, dépendance `@netlify/blobs`). Ne jamais installer `node_modules` dans le projet.

## Organisation du JS (index.html)
- **Théorie** : `Q` (qualités d'accords → intervalles + symboles), `STYLES` (suites en degrés par style et par mode), `info(tok)` qui transforme un jeton en accord concret.
  - Notation des suites : `'ii:m9 V:13 I:maj9 vi:m9'`, `degré:qualité`, `@degré` = accord sur basse (ex. `IV:maj9@V`).
  - **Accords exacts** (importés) : jeton `~ton|jeton|nom|basse|notes` (`rawTok`, `parseRaw`, `rawInfo`) : notes MIDI exactes, tonalité d'origine, nom du fichier, accord Vamp reconnu s'il y en a un. Transposés du plus petit intervalle dans une autre tonalité. `validTok` refuse tout jeton illisible (mémoire, bibliothèque, synchro).
  - Les 12 « autres accords » = les jetons les plus fréquents des suites du style, sans ceux de la suite en cours, complétés si besoin par les accords courants des autres styles du même mode (sans rôle en double), triés par degré (`otherChords`), gardés dans `st.others`.
- **Générateur** (`role`, `graph`, `genCandidates`, `generate`) : chaque accord est ramené à son rôle (degré + famille). Un passage A → B n'est permis que s'il existe dans une suite écrite du même mode : dans le style lui-même, ou, entre deux accords de la gamme seulement, dans 2 suites écrites d'autres styles. Règles en plus : 4 rôles différents (sauf tonique tenue sur 3 et 4), même fondamentale seulement côte à côte, 2 dominantes au plus, 2 accords de la gamme au moins, 2 passages propres au style, 1er accord qui ouvre déjà une suite écrite, pas de triade nue. Les suites écrites à la main restent toutes possibles. **Ajouter des suites écrites enrichit le générateur** : c'est la façon sûre de l'étendre. Après une modification des suites ou des règles, relancer un test en masse (tous les styles, avec et sans cadenas) et relire des tirages.
- **Conduite des voix** : voicings sans fondamentale pour les accords de 4 sons et plus (la basse joue la fondamentale). On teste tous les renversements et on garde celui qui bouge le moins, registre Mi3 à Do6 (MIDI 52 à 84) (`candidates`, `moveCost`, `voiceSuite`, `suiteVoicings`). Un accord exact garde ses notes.
- **Dé et liste du mode Edit** (`slotOptions`) : accords du style pour une place, rangés du meilleur au moins bon (les deux passages permis vers les voisins, autre fonction puis même fonction ; un seul passage ; le reste), jamais le même rôle qu'un voisin. `rollSlot` fait le tour de toutes les idées avant d'en redonner une. `slotChoices` en tire la liste du dessous en mode Edit (12 au plus, accord en place d'abord, à égalité les plus courants du style : `styleRank`), gardée dans `pick` tant que la place et ses voisins ne changent pas ; `bestFit` choisit l'accord ajouté par Add.
- **Rendu** : `renderSelectors`, `renderPads` (la suite, puis `renderLower` : les accords du dessous, `lowerList` = `st.others` ou, en mode Edit, `slotChoices`), `renderEdit`, `renderStatus` (nom de la suite à l'écran, point sur Save), `showChord`, `renderSound`.
- **Retour et édition** : `pushHistory` / `goBack` / `goForward` (piles `past` et `future`, 50 étapes), `remember` (12 dernières suites vues par style, que Generate évite), `selectSlot`, `placeLower` / `placeAt` (remplacer), `editAction` (add / del), `toggleLock`, `diceAt`, glisser-déposer (`dragCandidate`, `dragMove`, `dropTarget`, `doDrop`), « Other chord » (`openOther`, `ocTok` via `spellTok`, `useOther`), `MAX_CHORDS` = 12. `st.locks` est aligné sur la suite (`lockList`), seuls les cadenas des places 1 à 4 comptent.
- **Synthé Web Audio** : `PRESETS` (soustractif pour Juno, Cordes, Orgue ; FM pour Rhodes et Pluck), `ensureAudio` (chaîne compresseur, chorus stéréo, réverbe à convolution), `voice` / `release`.
  - Astuce mode silencieux iPhone : `navigator.audioSession.type = 'playback'` + boucle audio muette (`silentWav`). Ne pas retirer.
- **Jeu** : événements pointer sur les pads (`padOn` / `padOff`, pointer capture ; `pointercancel` = la page défile → `padCancel`, son coupé net), clavier de l'ordinateur (`KB_ROWS`, `kbLabel`, `kbHeld`), `keepAwake` (écran allumé).
- **MIDI** : `buildMidi(suite)` (format du boîtier, tempo du style), `parseMidi` (lecture), `recognize` (accords, tonalité, style ; accords exacts si les notes diffèrent de celles de Vamp), `shareMidi`, `fileBase`, `boxName`, `markerName`.
- **Bibliothèque** : `lib.items` (`{ id, name, style, mode, key, toks, created, updated }`, suppression = `{ id, deleted, updated }` gardée 180 jours), `saveLib`, `renderLib`, `loadItem`, `openSave`, `saveToLibrary` (met à jour la suite chargée si le nom n'a pas changé), `st.libId` = suite de la bibliothèque à l'écran. Sur grand écran, `#libSheet` devient un panneau fixe (`wideMQ`, `libPanel`, `libShown`, `layoutLib`) : `openSheet` / `closeSheets` le laissent tranquille.
- **Mise en page** : `.app` contient `.side` (style + tonalité, puis la bibliothèque) et `.main` (accord joué, suite, autres accords, barre). Sur téléphone, `.side` et `.main` sont en `display: contents` (une seule colonne, comme avant) ; à partir de 1040 px, `.app` est une grille à 2 colonnes.
- **Boîtier** : `sendToBox`, `loadFromBox`, `importFiles` (pas de doublon : même signature sonore `itemSig`), `boxFolder`.
- **Synchro** : Netlify Identity sans bibliothèque externe (`/.netlify/identity/settings`, `/authorize?provider=google`, `/token` pour renouveler, jetons gardés dans `vamp-auth`) ; `syncNow` lit `/api/library`, fusionne (`mergeItems` : la plus récente gagne), écrit avec `If-Match` (412 → on relit et on refusionne). La fonction vérifie le jeton auprès de Netlify Identity et range un fichier par compte dans Netlify Blobs.
- **Préférences et données** : localStorage, clés `atelier-accords-v3` (style, mode, tonalité, notation, son, curseurs), `atelier-accords-picker`, `vamp-current` (suite en cours), `vamp-library` (bibliothèque), `vamp-auth` (connexion). Ne pas renommer ces clés sans migration, sinon les réglages et les suites des utilisateurs sont perdus.

## Choix techniques à respecter
- Un seul `index.html`, JS vanilla. Pas de framework, pas de build, pas de dépendances côté app (sauf Google Fonts : Geist, Geist Mono). Seule la fonction Netlify utilise `@netlify/blobs`.
- Son 100 % Web Audio, pas d'échantillons.
- L'app doit marcher sans compte et sans réseau : tout est d'abord enregistré sur l'appareil, la synchro est un plus. Sur GitHub Pages (sans Netlify Identity), le compte n'apparaît pas.
- **À CHAQUE modification d'un fichier de l'app, incrémenter `VERSION` en haut de `sw.js`** (`vamp-v15` → `vamp-v16`…), sinon les iPhone gardent l'ancienne version en cache.
- Si on ajoute un fichier à l'app, l'ajouter aussi à `APP_FILES` dans `sw.js`.

## Design
- Thème clair unique. Bleu cobalt `#2f4fd8`, encre `#1d1e22`, fond `#fafafb`, filets gris clair, interface aérée.
- Le CSS est empilé en couches : les règles de la fin (« Finitions », « Version aérée », puis feuilles et bibliothèque) écrasent celles du début. Vérifier la dernière règle qui s'applique avant de modifier un style.
- **iPhone SE (375×667)** : tout doit tenir sans défiler, du haut jusqu'aux 4 pads de la suite (suite de 4 accords).
- Aucun texte ne doit déborder ni se chevaucher, même avec les noms les plus longs en notation Do Ré Mi (ex. « Si♭maj7♯11/Do »).

## Façon de travailler avec l'utilisateur
- Expliquer en français, simplement : l'utilisateur est musicien (théorie niveau intermédiaire), pas développeur pro.
- Avant une modification importante, résumer en 2 ou 3 lignes ce qui va être fait.
- Changer seulement ce qui est demandé ; ne pas casser ce qui marche.
- Après chaque changement : vérifier que la page se charge sans erreur console et que la mise en page tient en 375×667 (navigateur headless installé dans le scratchpad, jamais dans le projet). Dire ensuite ce qu'il faut tester sur l'iPhone : le son, le menu de partage, la connexion Google et la clé USB du boîtier ne se testent bien que sur l'appareil.
- Un commit Git à chaque étape qui fonctionne, message clair en français.
