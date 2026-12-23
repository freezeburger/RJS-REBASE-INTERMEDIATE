# React JS


**Commandes utiles:**

```
npm install
npm start                 # application (Vite)
npm run dev:api           # API locale json-server sur http://localhost:5050 (data/db.json)
npm run storybook         # catalogue de composants sur http://localhost:6006
npm test                  # tests (Vitest)
git branch -M dev
```

**Générateurs (voir [Générateurs de code](#générateurs-de-code)) :**

```
npx generate-react-cli component NomComposant                 # src/components
npx generate-react-cli component NomFeature --type=feature    # src/features
npx generate-react-cli component NomPage --type=page          # src/pages
npx generate-react-cli component Nom --type=hook              # src/hooks/useNom.ts
```



## Fondamentaux

- NodeJS + NPM (LTS)
- VS Code
- Composant et Render State
    - npm create vite
    - react devtools https://react.dev/learn/react-developer-tools
    - redux devtools https://github.com/reduxjs/redux-devtools

## Architecture d'une Application React avec TypeScript et Redux

### Project

<!-- LINE_COUNT_PLACEHOLDER_1 -->

**Lines of Code:** `2820`  
**Project Size:** Growing codebase 🏗️

| Extension | Files | Effective LOC |
|-----------|--------|----------------:|
| `.tsx` | 91 | 1667 |
| `.ts` | 15 | 391 |
| `.mdx` | 1 | 327 |
| `.md` | 7 | 265 |
| `.css` | 26 | 165 |
| `.avif` | 1 | 5 |
| `no_ext` | 8 | 0 |
| **Total** | **149** | **2820** |

<!-- LINE_COUNT_PLACEHOLDER_2 -->

### TypeScript

TypeScript est un sur-ensemble de JavaScript qui ajoute un typage statique optionnel. Dans une application React à moyenne ou grande échelle, le typage permet :

- **Meilleure lisibilité et maintenabilité** du code
- **Détection d’erreurs à la compilation**
- **Auto-complétion et navigation améliorée** dans les éditeurs de code
- Une **documentation implicite** via les types

Cela est particulièrement utile pour les projets en équipe et pour les applications avec une logique métier complexe.

### Redux et les Design Patterns associés

Redux est un conteneur d’état prévisible pour les applications JavaScript. Il repose sur plusieurs principes de conception solides issus des design patterns classiques :

- **Flux unidirectionnel des données** (inspiré de l’architecture Flux de Facebook)
- **Command Query Responsibility Segregation (CQRS)** : séparation des lectures (selectors) et des écritures (actions)
- **Event Sourcing** : les actions représentent des événements immuables
- **Mediator Pattern** : le `store` agit comme intermédiaire entre les vues et la logique métier

Ces choix favorisent la **prévisibilité**, la **testabilité** et la **débogabilité** de l’application.

---

## Structure de l’Application : Components vs Features vs Pages

Voici l’architecture du projet, basée sur une séparation claire des responsabilités.

```
src/
│
├── components/           # Composants de présentation purs (UI)
│   ├── Header.tsx
│   └── HeaderPage/
│
├── features/             # Composants métier (logique, données, formulaires)
│   ├── ProductFilter/
│   └── ProductItem/
│
├── pages/                # Pages associées à une route (chargées en lazy)
│   ├── HomePage.tsx
│   └── ListPage/
│
├── layouts/              # Gabarits partagés par les routes (nav, header, footer)
│   └── AppLayout.tsx
│
├── hooks/                # Hooks personnalisés + ré-export des hooks externes
│   └── useGlobalEvent.ts
│
├── core/                 # Types, DTO et services (aucun JSX)
│   ├── types/
│   └── services/
│
├── store/                # Redux store, slices, middlewares
│   └── store.ts
│
├── vendors/              # Configuration des librairies tierces (axios…)
│
├── Router.ts             # Déclaration des routes (react-router)
└── App.tsx               # Point d’entrée : CSS globaux + <RouterProvider />
```

Chaque dossier expose un **barrel** `index.tsx` qui permet des imports groupés :

```tsx
import * as UI from '@/components';
import * as Hooks from '@/hooks';
import * as Core from '@/core';
```

> ⚠️ Les générateurs ne mettent **pas** à jour ces barrels : pensez à ajouter l’export à la main.

### Presentation Components (`components/`)

```
npx generate-react-cli component COMPONENT_NAME
```

- Composants **purs** : pas de logique métier, pas d’accès au store ni à l’API
- Reçoivent **uniquement des props**
- Facilement testables et réutilisables (test + story générés)

**Exemple :**
```tsx
// UserCard.tsx
type Props = {
  name: string;
  avatarUrl: string;
};

export const UserCard: React.FC<Props> = ({ name, avatarUrl }) => (
  <div className="card">
    <img src={avatarUrl} alt={name} className="card-img-top" />
    <p className="card-body mb-0">{name}</p>
  </div>
);
```

---

### Features (`features/`)

```
npx generate-react-cli component FEATURE_NAME --type=feature
```

- Composants **métier** : chargent les données, gèrent un formulaire, dispatchent des actions
- La logique peut être extraite dans le hook local `useLogic.hook.tsx` (généré)
- Fournissent des props aux composants de présentation

**Exemple :**
```tsx
// UserList.tsx
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { fetchUsers } from "@/store/userSlice";
import { UserCard } from "@/components/UserCard";

export const UserList: React.FC = () => {
  const users = useAppSelector(state => state.user.list);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <>
      {users.map(user => (
        <UserCard key={user.id} name={user.name} avatarUrl={user.avatar} />
      ))}
    </>
  );
};
```

---

### Pages (`pages/`)

```
npx generate-react-cli component PAGE_NAME --type=page
```

- Composants de **haut niveau** associés à une **route**
- Combinent des **features** et des **components**
- Sont rendues dans le `<Outlet />` de `AppLayout` : la navigation, le titre et le footer viennent du layout
- Sont chargées en **lazy loading** (`PageName.lazy.tsx` + `Suspense`)

Après génération, déclarer la page :

```tsx
// src/pages/index.tsx
export { default as Profile } from './ProfilePage/ProfilePage.lazy';

// src/Router.ts (dans children)
{ path: "/profile", Component: Pages.Profile, handle: { title: "Profile" } }
```

Le `handle.title` alimente à la fois le menu et le titre de page dans `AppLayout`.

---

### Hooks (`hooks/`)

```
npx generate-react-cli component NAME --type=hook
```

- Génère `src/hooks/useName.ts` (sans dossier, option `flat`)
- Donner le nom **sans** le préfixe `use` : `Counter` ➜ `useCounter`
- Ajouter l’export dans `src/hooks/index.tsx`

---

## Générateurs de code

La configuration se trouve dans [`generate-react-cli.json`](./generate-react-cli.json), les modèles dans [`templates/`](./templates).

| Type (`--type=`) | Dossier          | Fichiers générés                                              |
|------------------|------------------|---------------------------------------------------------------|
| *(défaut)*       | `src/components` | `Name.tsx`, `Name.style.css`, `Name.test.tsx`, `Name.stories.tsx`, `index.tsx` |
| `feature`        | `src/features`   | `Name.tsx`, `Name.style.css`, `Name.test.tsx`, `useLogic.hook.tsx`, `index.tsx` |
| `page`           | `src/pages`      | `Name.tsx`, `Name.lazy.tsx`, `Name.style.css`, `index.tsx`    |
| `hook`           | `src/hooks`      | `useName.ts`                                                  |

**Règles d’usage :**

- Toujours écrire `--type=page` (avec `=`) : la forme `--type page` n’est pas reconnue par generate-react-cli
- Utiliser un nom en **PascalCase** (`ProductCard`, pas `product-card`) : il sert aussi de nom de fichier
- Chaque option peut être forcée à la volée : `--withStory=true`, `--withTest=false`, `--dry-run` pour prévisualiser
- Dans les modèles, `TemplateName` est remplacé par le nom en PascalCase (`templateName` ➜ camelCase, `template-name` ➜ kebab-case)

---

## Style : Bootstrap uniquement

Milestone pédagogique : toute la mise en forme passe par **Bootstrap 5** (importé une seule fois dans `App.tsx`).

```tsx
import 'bootstrap/dist/css/bootstrap.min.css'
```

- Pas de CSS personnalisé : `index.css` et les fichiers `*.css` des composants restent vides
- On utilise les **composants** (`navbar`, `card`, `badge`, `alert`, `spinner-border`, `form-control`…)
- et les **utilitaires** (`d-flex`, `gap-3`, `row` / `col-lg-*`, `mb-3`, `text-body-secondary`…)
- `NavLink` (react-router) ajoute automatiquement la classe `active`, compatible avec `nav-link`

Documentation : https://getbootstrap.com/docs/5.3/

---

## Conclusion

Cette architecture permet de :

- Séparer clairement les responsabilités
- Réutiliser les composants visuels
- Rendre les composants de présentation testables
- Centraliser la logique métier dans les features et Redux
- Favoriser une montée en complexité maîtrisée

Grâce à l’usage combiné de **TypeScript**, de **Redux** et d’une **architecture en couches**, le développement reste fluide, maintenable et scalable dans le temps.
