# Spécifications Techniques — Générateur de site web avec LLM

## Objectif

Créer une application web (React + Vite + TypeScript) permettant de générer un site statique (HTML/CSS) via un chat alimenté par un LLM (OpenAI). L'utilisateur échange avec le LLM pour préciser ses besoins, puis télécharge les fichiers générés.

---

## Stack technique

- **Frontend** : React 18+, Vite, TypeScript
- **UI** : TailwindCSS
- **LLM** : API OpenAI (fetch)
- **Tests** : Vitest
- **Aucun backend** (tout se fait côté client)

---

## Fonctionnalités

### 1. Interface utilisateur

- **Sidebar gauche** : Chat interactif avec le LLM pour recueillir les besoins de l'utilisateur (questions ouvertes, QCM si besoin).
- **Zone principale droite** : Affichage du code HTML/CSS généré, rendu visuel du site.
- **Switch thème clair/sombre** (mode toggle).
- **Bouton de téléchargement** pour récupérer les fichiers générés (HTML/CSS).

### 2. Chat & collecte des besoins

- Le LLM pose dynamiquement des questions pour obtenir toutes les spécifications nécessaires (type de site, sections, style, fonctionnalités…).
- Pas de type de site prédéfini : la demande est libre.
- Style moderne/épuré par défaut, modifiable selon la demande.
- Les réponses de l'utilisateur sont utilisées pour générer le code.

### 3. Génération & affichage

- Le LLM génère le code HTML et CSS selon les spécifications collectées.
- Affichage du code généré et rendu visuel du site dans la zone principale.
- Possibilité de télécharger les fichiers générés.

### 4. Tests

- Utilisation de Vitest pour tester les composants React et les services (ex : LLMService).

---

## Structure des fichiers

```
src/
  components/
    ChatInterface.tsx
    CodeDisplay.tsx
    ThemeSwitch.tsx
    DownloadButton.tsx
  llm/
    LLMService.ts
  App.tsx
  main.tsx
  index.css
  types/
    index.ts
public/
  ...
tests/
  App.test.tsx
  LLMService.test.ts
```

---

## Sécurité

- La clé API OpenAI doit être saisie par l'utilisateur ou stockée localement (jamais exposée publiquement).

---

## Contraintes

- Application 100% frontend, aucune logique serveur.
- Responsive et accessible.
- Code commenté et typé.

---

## Évolutions possibles

- Ajout d’autres modèles LLM.
- Génération de fichiers JS ou assets.
-