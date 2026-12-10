# Cahier des charges : Waste Collection Coordination System

Projet SWE203 (Web Programming), Groupe 4. Front-end React.js uniquement, sans backend. Document de reprise mis à jour le 9 décembre 2026.

## 0. Pour reprendre avec une autre IA

Colle ce texte au début de la conversation avec l'autre IA, puis joins ce document :

> Je suis étudiant débutant en développement web, dans une équipe de 4. Nous construisons le projet « Waste Collection Coordination System » en React avec Vite. Ce document décrit le projet, nos décisions et l'avancement. Continue à partir de l'étape indiquée dans la section 6. Règles : réponds en français ; avance par micro-étapes (une seule chose à la fois) ; à chaque étape donne le code exact à écrire, le fichier concerné et une explication simple de chaque morceau ; indique où trouver la documentation officielle de chaque librairie ; n'enchaîne pas plusieurs étapes d'un coup ; attends ma confirmation avant de passer à la suite ; en cas de problème, demande-moi le message d'erreur exact.

## 1. Le projet

Plateforme permettant aux habitants de **signaler** des déchets (lieu, catégorie, description, photo) et de **suivre** leur demande de collecte. Pas de backend : les données sont fictives (fichiers JS) et conservées dans le localStorage.

Consigne du cours : React.js obligatoire. Évaluation sur l'architecture de composants, les hooks, le routing, la gestion d'état, la validation de formulaire, le responsive et l'UX.

## 2. Équipe et répartition proposée

- **Membre A (responsable du dépôt, Daniel)** : squelette, routing, Context/Reducer, relecture des Pull Requests.
- **Membre B** : formulaire de signalement (NewReport, validation, upload photo, code de suivi).
- **Membre C** : liste, détail, suivi (Reports, ReportDetail, Track, filtres, StatusTimeline).
- **Membre D** : design (Tailwind, charte de couleurs, Navbar, Footer, Home, Dashboard, Admin).

Tout le monde code. Chacun travaille sur ses propres fichiers pour éviter les conflits Git. Profil de l'équipe : débutants en React et en Git, on avance pas à pas.

## 3. Stack et décisions

- **React + Vite** (JavaScript, ESLint, sans Vite DevTools).
- **react-router** (mode Declarative). Attention : le paquet s'appelle désormais `react-router`. `react-router-dom` apparaît dans les anciens tutoriels et a été retiré dans la v8 ; remplacer l'import par `react-router`.
- **react-hook-form** pour le formulaire et la validation.
- **sonner** pour les notifications (toasts).
- **Tailwind CSS** pour le style (vu en cours semaines 2 et 4). Ne pas mélanger avec Bootstrap.
- Composants Tailwind à copier puis adapter : Flowbite (flowbite.com, section Components), HyperUI (hyperui.dev), Preline, daisyUI.
- État global : Context API + `useReducer` ; persistance via un hook `useLocalStorage`.
- Plus tard : recharts (graphiques), react-leaflet (carte), i18n (optionnel).

## 4. Environnement et problèmes déjà rencontrés

- Dépôt GitHub : https://github.com/danielKetcha-coder/waste-collection-system (public).
- Dossier local du responsable : `C:\\projets\\waste-collection-system`. **Ne pas travailler dans OneDrive** : Git et PowerShell y étaient bloqués (« Access is denied »).
- Le `.gitignore` de Vite ignore déjà `node_modules`. Ne jamais commiter `node_modules`.
- Si `git push` répond « Connection was reset » : réessayer, ou `git config --global http.version HTTP/1.1`, ou désactiver temporairement la protection web de l'antivirus (Avast, 360 Total Security), ou changer de réseau.
- Un seul serveur `npm run dev` à la fois par projet (sinon erreur « Found another Vite dev process »).
- React Router récent demande Node 22 ou plus. Vérifier avec `node -v`.

## 5. Workflow Git de l'équipe

Branches : `main` (stable, protégée par un ruleset GitHub, Pull Request obligatoire), `develop` (intégration), `feature/...` (une par fonctionnalité).

Cycle de travail de chaque membre :

```
git switch develop
git pull
git switch -c feature/nom-de-la-fonctionnalite
# ... coder ...
git add .
git commit -m 'feat: description courte'
git push -u origin feature/nom-de-la-fonctionnalite
```

Puis sur GitHub : ouvrir une **Pull Request vers develop**, demander une relecture à un autre membre, fusionner. Les autres font ensuite `git switch develop`, `git pull`, et `npm install` si une librairie a été ajoutée.

Règles :

- Une seule personne installe une librairie (`npm i ...`), commite `package.json` et `package-lock.json`, et prévient le groupe. Les autres font `git pull` puis `npm install`.
- Préfixes de commit : `feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`.
- Avant de modifier un fichier partagé (`App.jsx`, `main.jsx`, `package.json`, le contexte global), prévenir le groupe.
- À faire quand les 3 membres ont accepté l'invitation : passer les approbations requises du ruleset de 0 à 1.
- À la fin du projet : Pull Request de `develop` vers `main`.

## 6. État d'avancement (à mettre à jour)

Fait :

- Projet Vite + React créé, ESLint choisi.
- Dépôt GitHub créé, premier commit poussé sur `main`, branche `develop` créée.
- Ruleset « Protect main » actif (PR obligatoire, suppression et force push bloqués).
- Branche `feature/routing` créée.
- `react-router` installé ; `<BrowserRouter>` ajouté dans `src/main.jsx` autour de `<App />` (dans `<StrictMode>`).
- Dossier `src/pages` créé avec un fichier `Home.jsx` vide.

En cours : **Étape 1.3** (écrire Home.jsx et la première route dans App.jsx).

À faire : voir la section 7. Les 3 autres membres doivent installer Node, Git, VS Code, accepter l'invitation GitHub et cloner le projet.

## 7. Feuille de route détaillée

### Étape 1 : Squelette et navigation (responsable : A)

Branche : `feature/routing`.

- **1.1** Installer React Router : `npm i react-router` (fait).
- **1.2** Entourer `<App />` de `<BrowserRouter>` dans `src/main.jsx` (fait).
- **1.3** Écrire `src/pages/Home.jsx` :

```
function Home() {
  return (
    <div>
      <h1>Accueil</h1>
    </div>
  );
}

export default Home;
```

Puis remplacer le contenu de `src/App.jsx` :

```
import { Routes, Route } from 'react-router';
import Home from './pages/Home';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
    </Routes>
  );
}

export default App;
```

Supprimer les anciens imports de la démo Vite (logos, `useState`, `App.css`). Vérifier sur http://localhost:5173/ que « Accueil » s'affiche.

- **1.4** Créer les autres pages vides, sur le même modèle que Home : `Reports`, `NewReport`, `ReportDetail`, `Track`, `NotFound`. Ajouter leurs routes : `/reports`, `/new`, `/reports/:id`, `/track`, et `path='*'` pour la page 404.
- **1.5** Créer `src/components/layout/Layout.jsx` qui contient `<Navbar />`, un `<main>` avec `<Outlet />` (import depuis `react-router`) et `<Footer />`. Dans `App.jsx`, entourer les routes par `<Route element={<Layout />}> ... </Route>` pour que toutes les pages partagent le même Layout.
- **1.6** Créer `Navbar.jsx` avec des `NavLink` (et non des balises `<a>`) vers chaque page ; `Footer.jsx` simple.
- **1.7** Commit, push, Pull Request vers `develop`, fusion.

Critère de réussite : on clique dans la Navbar, la page change sans recharger, l'adresse change, une adresse inconnue affiche la page 404.

Doc : reactrouter.com, Start, Modes, Declarative (Installation, Routing, Navigating).

### Étape 2 : Style et charte graphique (responsable : D, validation par vote de l'équipe)

Branche : `feature/styles`.

- Installer Tailwind en suivant la page officielle *tailwindcss.com, Docs, Installation, Using Vite* (les commandes dépendent de la version : suivre la page, pas un tutoriel ancien). Commiter `package.json` et `package-lock.json`.
- Chaque membre propose une palette (coolors.co), l'équipe vote, puis on la fige à un seul endroit (variables CSS ou configuration Tailwind). Aucune couleur écrite en dur dans les composants.
- Vérifier le contraste du texte (ratio d'au moins 4,5:1, outil WebAIM).
- Proposition de couleurs de statut : Envoyé gris, Validé bleu, Planifié jaune, En cours orange, Collecté vert, Rejeté rouge. Ne pas utiliser la couleur seule : ajouter aussi le texte du statut.
- Mettre en forme Navbar (menu burger sur mobile), Footer et Home en copiant des composants sur Flowbite ou HyperUI.
- Conversion HTML vers JSX : `class` devient `className`, balises sans fermeture écrites `<img />`, un seul élément parent.

Critère de réussite : le site est cohérent visuellement et lisible sur téléphone.

### Étape 3 : Données fictives et affichage (responsable : C)

Branche : `feature/reports-list`.

- Créer `src/data/mockReports.js` (8 à 12 signalements, voir le modèle de données en section 9) et `src/data/categories.js`.
- Composants : `StatusBadge`, `ReportCard` (reçoivent leurs données par props).
- Page `Reports` : affichage de la liste avec `.map()` et une `key` unique par élément (cours semaine 4).
- Gérer l'état vide (aucun résultat).

Critère de réussite : la liste s'affiche en grille responsive avec des badges colorés.

### Étape 4 : Formulaire de signalement (responsable : B)

Branche : `feature/report-form`.

- Installer : `npm i react-hook-form`. Doc : react-hook-form.com, Get Started (`useForm`, `register`, `handleSubmit`, `formState: { errors }`).
- Champs : titre, description, catégorie (select), région, ville, quartier, repère, urgence, photo.
- Validation : champs obligatoires, description d'au moins 20 caractères, localisation requise, photo en JPG ou PNG de moins de 2 Mo, messages d'erreur affichés sous chaque champ.
- Accessibilité (cours semaine 1) : un `label` relié à chaque champ, `fieldset` et `legend` pour regrouper, types d'input adaptés.
- Aperçu de la photo avant envoi (`FileReader` ou `URL.createObjectURL`).
- Générer un code de suivi du type `WST-2026-0042` dans `src/utils/generateTrackingCode.js`.
- Installer `npm i sonner` (un seul membre, puis prévenir le groupe). Placer `<Toaster />` une fois dans l'application, appeler `toast.success('...')` après l'envoi. Afficher ensuite un écran de confirmation avec le code.
- Afficher les données avec `textContent` ou JSX, jamais avec `innerHTML` (risque XSS, cours semaine 3).

Critère de réussite : un formulaire invalide ne s'envoie pas et montre des erreurs claires ; un formulaire valide affiche un toast et le code de suivi.

### Étape 5 : État global et persistance (responsable : A)

Branche : `feature/state`.

- Créer `src/context/ReportsContext.jsx` avec `createContext`, un `reducer` (actions `ADD_REPORT`, `UPDATE_STATUS`, `ADD_SUPPORT`, `DELETE_REPORT`) et un Provider placé dans `main.jsx` autour de `<App />`.
- Créer le hook `src/hooks/useLocalStorage.js` pour sauvegarder les signalements.
- Simuler un chargement avec `useEffect` et `setTimeout`, avec un indicateur de chargement (skeleton).
- Brancher le formulaire (étape 4) pour que les nouveaux signalements apparaissent dans la liste.

Critère de réussite : un signalement créé apparaît dans la liste et reste après rechargement de la page.

### Étape 6 : Détail et suivi (responsable : C)

Branche : `feature/detail-track`.

- Page `/reports/:id` : lire l'identifiant avec `useParams`, retrouver le signalement dans le contexte, afficher toutes les informations, la photo et l'historique ; message clair si l'identifiant n'existe pas.
- Composant `StatusTimeline` (stepper : Envoyé, Validé, Planifié, En cours, Collecté).
- Page `/track` : champ pour saisir le code de suivi, redirection avec `useNavigate` vers le détail.
- Bouton « Moi aussi je l'ai vu » (+1).

Critère de réussite : saisir un code valide mène au bon signalement avec sa timeline.

### Étape 7 : Recherche, filtres et tri (responsable : C)

Branche : `feature/filters`.

- Recherche textuelle avec un hook `useDebounce`.
- Filtres par catégorie, statut, ville ou quartier, urgence ; tri par date ou urgence (`filter`, `sort`, cours semaine 3).
- Pagination ou bouton « charger plus ».
- Bascule vue liste / vue grille.

### Étape 8 : Extras pour se démarquer (répartis selon le temps)

- Vue admin : changer le statut, assigner une équipe, notes internes, connexion simulée avec route protégée.
- Tableau de bord : total, en attente, collectés, taux de résolution, graphiques par catégorie et par quartier (recharts).
- Mode sombre, carte (react-leaflet), FR/EN, notifications simulées.

### Étape 9 : Finitions et rendu

- Responsive vérifié à plusieurs largeurs, aucun défilement horizontal involontaire.
- Accessibilité : navigation au clavier, focus visible, textes alternatifs sur les images.
- Audit Lighthouse avant et après optimisation (images compressées, lazy loading des pages avec `lazy` et `Suspense`), résultats réels notés (cours semaine 6).
- README du dépôt : description, installation (`npm install`, `npm run dev`), structure, captures d'écran, répartition du travail.
- Déploiement (Vercel ou Netlify).
- Pull Request finale de `develop` vers `main`.

## 8. Pages et routes

| Route | Page | Rôle |
| --- | --- | --- |
| `/` | Home | Présentation, bouton « Signaler », statistiques |
| `/new` | NewReport | Formulaire de signalement |
| `/reports` | Reports | Liste avec recherche, filtres, tri |
| `/reports/:id` | ReportDetail | Détail, photo, timeline |
| `/track` | Track | Suivi par code |
| `/admin` | Admin (optionnel) | Gestion des statuts |
| `/dashboard` | Dashboard (optionnel) | Statistiques |
| `*` | NotFound | Page 404 |

## 9. Modèle de données

Catégories : ménagers, plastiques, encombrants, déchets verts, gravats, dangereux, électroniques. Statuts : submitted, validated, scheduled, in\_progress, collected, rejected. Urgence : low, medium, high.

```
{
  id: 'WST-2026-0042',
  title: 'Tas d ordures devant le marché',
  description: '...',
  category: 'household',
  location: { region: 'Littoral', city: 'Douala', neighborhood: 'Bonabéri', landmark: 'Carrefour ...' },
  image: 'data:image/...',
  urgency: 'high',
  status: 'scheduled',
  createdAt: '2026-12-08T10:00:00Z',
  history: [{ status: 'submitted', date: '...' }, { status: 'validated', date: '...' }],
  supporters: 3
}
```

## 10. Structure et conventions

```
src/
  components/ layout/ reports/ forms/ ui/
  pages/
  context/
  hooks/
  data/
  utils/
  App.jsx
  main.jsx
```

- Composants en `PascalCase`, hooks en `useCamelCase`.
- Code et messages de commit en anglais ; textes de l'interface en français.
- Toujours `Link` ou `NavLink` pour naviguer, jamais une `div` cliquable.
- Un composant par fichier, `export default` en fin de fichier.
- Les couleurs viennent uniquement de la charte (variables ou configuration Tailwind).

## 11. Contexte local utile

Opérateurs réels de gestion des déchets au Cameroun, pour inspirer les équipes de collecte fictives : HYSACAM (opérateur historique), Genelcam (partage la collecte à Douala depuis 2026), Thychlof, la Régie de la propreté urbaine de Douala, avec la Communauté urbaine et les mairies d'arrondissement. Ne pas utiliser leurs logos. Dans le formulaire, prévoir un champ « repère » (par exemple « près du marché ») car les adresses précises sont rares.
